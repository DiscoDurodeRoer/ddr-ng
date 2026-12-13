import {
  Component,
  TemplateRef,
  ViewEncapsulation,
  inject,
  input,
  output,
  contentChild,
  effect,
  viewChild,
  model,
  InputSignal,
  InputSignalWithTransform,
  ModelSignal,
  OutputEmitterRef,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { FormValueControl, ValidationError, WithOptionalFieldTree } from '@angular/forms/signals';
import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrInputComponent } from 'ddr-ng/components/input';
import { DdrAutocompleteType, DdrInputError, DdrOrientationTooltip, DdrSize } from 'ddr-ng/types';

/**
 * Campo de email basado en ddr-input: usa un input nativo de tipo email
 * (teclado de email en móviles, autocompletado y validación del formato).
 */
@Component({
  selector: 'ddr-input-email',
  templateUrl: './ddr-input-email.component.html',
  styleUrl: './ddr-input-email.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [DdrInputComponent, NgTemplateOutlet],
})
export class DdrInputEmailComponent implements FormValueControl<string> {

  public readonly constants: DdrConstantsService = inject(DdrConstantsService);

  readonly ddrInput = viewChild.required(DdrInputComponent, { read: DdrInputComponent });

  readonly label: InputSignal<string | undefined> = input<string | undefined>();
  readonly placeholder: InputSignal<string> = input<string>('');
  readonly readonly: InputSignal<boolean> = input<boolean>(false);
  readonly required: InputSignal<boolean> = input<boolean>(false);
  readonly validate: InputSignal<boolean> = input<boolean>(false);
  readonly inline: InputSignal<boolean> = input<boolean>(false);
  readonly border: InputSignal<boolean> = input<boolean>(true);
  readonly size: InputSignal<DdrSize> = input<DdrSize>(this.constants.SIZE.MEDIUM);
  readonly tooltipOrientation: InputSignal<DdrOrientationTooltip> = input<DdrOrientationTooltip>(this.constants.ORIENTATION.BOTTOM);
  readonly tooltipText: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelBold: InputSignal<boolean> = input<boolean>(false);
  readonly focus: InputSignal<boolean> = input<boolean>(false);
  readonly transparent: InputSignal<boolean> = input<boolean>(false);
  readonly autocomplete: InputSignal<DdrAutocompleteType> = input<DdrAutocompleteType>('email');
  readonly pattern: InputSignal<readonly RegExp[]> = input<readonly RegExp[]>([]);
  readonly errors: InputSignal<readonly WithOptionalFieldTree<ValidationError>[]> = input<readonly WithOptionalFieldTree<ValidationError>[]>([]);
  readonly minLength: InputSignal<number | undefined> = input<number | undefined>(undefined);
  readonly maxLength: InputSignal<number | undefined> = input<number | undefined>(undefined);
  readonly disabled: InputSignal<boolean> = input<boolean>(false);
  readonly name: InputSignal<string> = input<string>('');
  readonly dirty: InputSignal<boolean> = input<boolean>(false);
  readonly hidden: InputSignal<boolean> | InputSignalWithTransform<boolean, unknown> = input<boolean>(false);
  readonly ariaLabel: InputSignal<string | undefined> = input<string | undefined>(undefined);

  public value: ModelSignal<string> = model<string>('');

  readonly hasErrors: OutputEmitterRef<DdrInputError> = output<DdrInputError>();
  readonly clickInput: OutputEmitterRef<MouseEvent> = output<MouseEvent>();
  readonly keyPressed: OutputEmitterRef<string> = output<string>();
  readonly inputText: OutputEmitterRef<string> = output<string>();
  readonly focusLost: OutputEmitterRef<void> = output<void>();

  readonly templateValidOutside = contentChild<TemplateRef<any> | null>('templateValid');
  readonly templateErrorsOutside = contentChild<TemplateRef<any> | null>('templateErrors');

  constructor() {
    // ddr-input pinta un input de tipo text: se cambia a email para tener la validación nativa del formato
    effect(() => this.ddrInput().input().nativeElement.type = this.constants.TYPE_INPUT.EMAIL);
  }

  onHasErrors($event: DdrInputError) {
    this.hasErrors.emit($event);
  }

  onKeyPressed($event: string) {
    this.keyPressed.emit($event);
  }

  onInputText($event: string) {
    this.inputText.emit($event);
  }

  onClickInput($event: MouseEvent) {
    this.clickInput.emit($event);
  }

  onFocusLost() {
    this.focusLost.emit();
  }
}
