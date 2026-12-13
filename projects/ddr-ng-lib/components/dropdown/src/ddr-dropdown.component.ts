import {
  Component,
  inject,
  TemplateRef,
  ViewEncapsulation,
  input,
  output,
  contentChild,
  viewChild,
  InputSignal,
  OutputEmitterRef,
  WritableSignal,
  signal,
  ModelSignal,
  model,
  effect,
  computed,
  Signal,
  ElementRef,
  untracked,
  afterRenderEffect,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import {
  FieldTree,
  form,
  FormField,
  FormValueControl,
  ValidationError,
  WithOptionalFieldTree,
} from '@angular/forms/signals';
import { DdrFilterDropdown } from './bean/filter-dropdown.model';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrTranslateService } from 'ddr-ng/translate';
import { DdrOrientationDropdown, DdrOrientationTooltip, DdrSize } from 'ddr-ng/types';
import { DdrClickOutsideDirective } from 'ddr-ng/directives/click-outside';
import { DdrSelectItem } from 'ddr-ng/models';
import { DdrInputGroupComponent } from 'ddr-ng/components/input-group';

let nextDropdownId = 0;

@Component({
  selector: 'ddr-dropdown',
  templateUrl: './ddr-dropdown.component.html',
  styleUrl: './ddr-dropdown.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [
    DdrInputGroupComponent,
    DdrTranslatePipe,
    DdrClickOutsideDirective,
    NgTemplateOutlet,
    FormField,
  ],
})
export class DdrDropdownComponent<T> implements FormValueControl<T | null> {
  
  public readonly constants: DdrConstantsService = inject(DdrConstantsService);
  private readonly ddrTranslate: DdrTranslateService = inject(DdrTranslateService);

  readonly options: InputSignal<DdrSelectItem<T>[]> = input.required<DdrSelectItem<T>[]>();
  readonly showFilter: InputSignal<boolean> = input<boolean>(true);
  readonly label: InputSignal<string | undefined> = input<string | undefined>();
  readonly name: InputSignal<string> = input<string>('');
  readonly inline: InputSignal<boolean> = input<boolean>(false);
  readonly validate: InputSignal<boolean> = input<boolean>(false);
  readonly orientation: InputSignal<DdrOrientationDropdown> = input<DdrOrientationDropdown>(this.constants.ORIENTATION_DROPDOWN.BOTTOM);
  readonly labelPlaceholderFilter: InputSignal<string> = input<string>('');
  readonly labelNoResults: InputSignal<string | undefined> = input<string | undefined>();
  readonly disabled: InputSignal<boolean> = input<boolean>(false);
  readonly placeholder: InputSignal<string> = input<string>('');
  readonly required: InputSignal<boolean> = input<boolean>(false);
  readonly translate: InputSignal<boolean> = input<boolean>(true);
  readonly modalOptions: InputSignal<boolean> = input<boolean>(false);
  readonly tooltipOrientation: InputSignal<DdrOrientationTooltip> = input<DdrOrientationTooltip>(this.constants.ORIENTATION.BOTTOM);
  readonly tooltipText: InputSignal<string | undefined> = input<string | undefined>();
  readonly closeOnSelect: InputSignal<boolean> = input<boolean>(true);
  readonly allowDeselect: InputSignal<boolean> = input<boolean>(false);
  readonly compareFn: InputSignal<Function> = input<Function>((a: T, b: T) => a === b);
  readonly size: InputSignal<DdrSize> = input<DdrSize>(this.constants.SIZE.MEDIUM,);
  readonly transparent: InputSignal<boolean> = input<boolean>(false);
  readonly textInput: InputSignal<string | undefined> = input<string | undefined>();
  readonly errors: InputSignal<readonly WithOptionalFieldTree<ValidationError>[]> = input<readonly WithOptionalFieldTree<ValidationError>[]>([]);
  readonly ariaLabel: InputSignal<string | undefined> = input<string | undefined>(undefined)

  public value: ModelSignal<T | null> = model<T | null>(null);

  readonly selectItem: OutputEmitterRef<DdrSelectItem<T>> = output<DdrSelectItem<T>>();

  readonly itemTemplateOutside = contentChild<TemplateRef<any> | null>('itemTemplate');
  readonly templateValidOutside = contentChild<TemplateRef<any> | null>('templateValid');
  readonly templateErrorsOutside = contentChild<TemplateRef<any> | null>('templateErrors');

  readonly inputGroup = viewChild.required(DdrInputGroupComponent);
  readonly filterInput = viewChild<ElementRef<HTMLInputElement>>('filterInput');

  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);

  public readonly listboxId: string = `ddr-dropdown-listbox-${nextDropdownId++}`;
  public showItems: WritableSignal<boolean> = signal<boolean>(false);
  /** Index (in optionsShow) of the option highlighted with the keyboard. */
  public activeIndex: WritableSignal<number> = signal<number>(-1);
  public activeOptionId: Signal<string | null> = computed<string | null>(() =>
    this.showItems() && this.activeIndex() >= 0 && this.activeIndex() < this.optionsShow().length
      ? this.optionId(this.activeIndex())
      : null,
  );
  public optionsShow: Signal<DdrSelectItem<T>[]> = computed<DdrSelectItem<T>[]>(
    () =>
      !this.options()?.length
        ? []
        : this.options()
          .filter((option) =>
            option.label
              .toLowerCase()
              .includes(this.filterForm.filter().value().toLowerCase()),
          )
          .map((option) => ({
            ...option,
            selected:
              this.value() != null
                ? this.compareFn()(option.value, this.value())
                : option.selected,
          })),
  );
  public valueShow: Signal<string> = computed(() =>
    this.value() != null
      ? this.options()
        .filter((option) => this.compareFn()(option.value, this.value()))
        .map((option) =>
          this.translate()
            ? this.ddrTranslate.getTranslate(option.label)
            : option.label,
        )
        .join(', ')
      : '',
  );

  public dirtyInput: WritableSignal<boolean> = signal<boolean>(false);
  public filterModel: WritableSignal<DdrFilterDropdown> = signal<DdrFilterDropdown>({ filter: '' });
  public filterForm: FieldTree<DdrFilterDropdown> = form(this.filterModel);

  public iconOrientation: Signal<string> = computed<string>(() =>
    this.orientation() === this.constants.ORIENTATION.BOTTOM
      ? 'bi bi-caret-down-fill'
      : 'bi bi-caret-up-fill',
  );

  constructor() {
    effect(() => this.selectValue(this.value()));

    // Typing in the filter highlights the first result again
    effect(() => {
      this.filterForm.filter().value();
      this.activeIndex.set(untracked(() => (this.showItems() ? 0 : -1)));
    });

    // When the panel opens: highlight the selected option and move the focus to the filter
    effect(() => {
      if (this.showItems()) {
        untracked(() => {
          const selected = this.optionsShow().findIndex((option) => option.selected);
          this.activeIndex.set(selected >= 0 ? selected : 0);
        });
        setTimeout(() => (this.filterInput()?.nativeElement ?? this.triggerInput())?.focus());
      } else {
        this.activeIndex.set(-1);
      }
    });

    // Combobox semantics of the trigger input and scroll of the highlighted option
    afterRenderEffect(() => {
      const trigger = this.triggerInput();
      const open = this.showItems();
      const activeId = this.activeOptionId();
      if (trigger) {
        trigger.setAttribute('role', 'combobox');
        trigger.setAttribute('aria-haspopup', 'listbox');
        trigger.setAttribute('aria-expanded', String(open));
        this.toggleAttribute(trigger, 'aria-controls', open ? this.listboxId : null);
        this.toggleAttribute(trigger, 'aria-activedescendant', open && !this.filterInput() ? activeId : null);
      }
      if (activeId) {
        this.host.nativeElement.querySelector(`#${activeId}`)?.scrollIntoView?.({ block: 'nearest' });
      }
    });
  }

  optionId(index: number): string {
    return `${this.listboxId}-option-${index}`;
  }

  private triggerInput(): HTMLInputElement | null {
    return this.host.nativeElement.querySelector<HTMLInputElement>('ddr-input-group input');
  }

  private toggleAttribute(element: HTMLElement, name: string, value: string | null) {
    if (value) {
      element.setAttribute(name, value);
    } else {
      element.removeAttribute(name);
    }
  }

  onKeydown(event: KeyboardEvent) {
    if (this.disabled()) {
      return;
    }
    const target = event.target as HTMLElement | null;
    const inFilter = !!target && target === this.filterInput()?.nativeElement;

    if (!this.showItems()) {
      const onTrigger = !!target && target === this.triggerInput();
      if (onTrigger && ['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        this.showItems.set(true);
      }
      return;
    }

    const total = this.optionsShow().length;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (total) this.activeIndex.update((index) => (index + 1) % total);
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (total) this.activeIndex.update((index) => (index <= 0 ? total - 1 : index - 1));
        break;
      case 'Home':
        if (!inFilter && total) {
          event.preventDefault();
          this.activeIndex.set(0);
        }
        break;
      case 'End':
        if (!inFilter && total) {
          event.preventDefault();
          this.activeIndex.set(total - 1);
        }
        break;
      case ' ':
        if (inFilter) break;
        event.preventDefault();
        this.selectActive();
        break;
      case 'Enter':
        event.preventDefault();
        this.selectActive();
        break;
      case 'Escape':
        event.preventDefault();
        this.closeAndFocusTrigger();
        break;
      case 'Tab':
        this.showItems.set(false);
        break;
    }
  }

  private selectActive() {
    const item = this.optionsShow()[this.activeIndex()];
    if (!item || item.disabled) {
      return;
    }
    this.onSelectItem(item);
    if (!this.showItems()) {
      this.triggerInput()?.focus();
    }
  }

  private closeAndFocusTrigger() {
    this.showItems.set(false);
    this.triggerInput()?.focus();
  }

  private selectValue(value: T | null) {
    if (this.value() !== null) {
      this.dirtyInput.set(true);
    }
    if (this.validate()) {
      if (value == null) {
        this.inputGroup().checkInput(this.constants.INPUT_ERRORS.ERROR);
      } else {
        this.inputGroup().checkInput(this.constants.INPUT_ERRORS.VALID);
      }
    }
  }

  togglePanelOptions() {
    if (!this.disabled()) {
      setTimeout(() => {
        this.showItems.update((value: boolean) => !value);
      }, 100);
    }
  }

  onSelectItem(item: DdrSelectItem<T>) {
    if (item.disabled) {
      return;
    }
    if (this.allowDeselect() || !item.selected) {
      item.selected = !item.selected;

      if (this.closeOnSelect()) {
        this.showItems.set(false);
      }

      this.value.set(item.selected ? item.value : null);

      this.selectItem.emit(item);
    }
  }

  hidePanelItems() {
    setTimeout(() => {
      this.showItems.set(false);
    }, 100);
  }
}
