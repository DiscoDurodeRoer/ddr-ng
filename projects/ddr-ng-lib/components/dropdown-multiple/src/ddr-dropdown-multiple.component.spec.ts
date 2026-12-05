import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { By } from '@angular/platform-browser';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrDropdownMultipleComponent } from './ddr-dropdown-multiple.component';
import { DdrButtonComponent } from 'ddr-ng/components/button';
import { DdrInputGroupComponent } from 'ddr-ng/components/input-group';
import { DdrCheckboxComponent } from 'ddr-ng/components/checkbox';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { DdrClickOutsideDirective } from 'ddr-ng/directives/click-outside';
import { DdrDropdownComponent } from 'ddr-ng/components/dropdown';

describe('DdrDropdownMultipleComponent', () => {
  let component: DdrDropdownMultipleComponent<{
    value: string;
  }>;
  let fixture: ComponentFixture<
    DdrDropdownMultipleComponent<{
      value: string;
    }>
  >;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        BrowserAnimationsModule,
        DdrButtonComponent,
        DdrInputGroupComponent,
        DdrCheckboxComponent,
        DdrTranslatePipe,
        DdrClickOutsideDirective,
        DdrDropdownComponent,
        DdrDropdownMultipleComponent,
      ],
      providers: [provideHttpClient(withXhr())],
    }).compileComponents();

    fixture = TestBed.createComponent(
      DdrDropdownMultipleComponent<{
        value: string;
      }>,
    );
    component = fixture.componentInstance;
    fixture.componentRef.setInput('options', [
      {
        label: 'Label1',
        value: { value: 'Value1' },
      },
      {
        label: 'Label2',
        value: { value: 'Value2' },
      },
      {
        label: 'Label3',
        value: { value: 'Value3' },
      },
      {
        label: 'Label4',
        value: { value: 'Value4' },
      },
    ]);
    fixture.componentRef.setInput(
      'compareFn',
      (
        a: {
          value: string;
        },
        b: {
          value: string;
        },
      ) => a.value == b.value,
    );

    fixture.detectChanges();
  });

  it('preload elements', () => {
    vi.spyOn(component.selectItems, 'emit');

    component.value.set([{ value: 'Value2' }, { value: 'Value3' }]);
    fixture.detectChanges();

    expect(component.value()).toEqual([
      { value: 'Value2' },
      { value: 'Value3' },
    ]);

    expect(component.textInput()).toBe('Label2, Label3');

    expect(
      component.selectItems.emit,
      'El evento selectItem no debe lanzarse',
    ).not.toHaveBeenCalledWith([
      {
        label: 'Label2',
        value: { value: 'Value2' },
      },
      {
        label: 'Label3',
        value: { value: 'Value3' },
      },
    ]);
  });

  it('elements should be selected', async () => {
    let inputGroup = fixture.debugElement.query(
      By.directive(DdrInputGroupComponent),
    );
    inputGroup.triggerEventHandler('action');
    await new Promise((r) => setTimeout(r, 150));
    fixture.detectChanges();

    let panelItems = fixture.debugElement.query(
      By.css('.ddr-dropdown__panel-items'),
    );
    expect(panelItems).not.toBeNull();

    vi.spyOn(component.selectItems, 'emit');

    let items = fixture.debugElement.queryAll(
      By.css('.ddr-dropdown__panel-items ul li'),
    );
    items[0].nativeElement.click();

    fixture.detectChanges();

    expect(component.value()).toEqual([{ value: 'Value1' }]);
    expect(component.textInput()).toBe('Label1');
    expect(
      component.selectItems.emit,
      'El evento selectItems debe lanzarse',
    ).toHaveBeenCalledWith([
      {
        label: 'Label1',
        value: { value: 'Value1' },
        selected: true,
      },
    ]);

    items = fixture.debugElement.queryAll(
      By.css('.ddr-dropdown__panel-items ul li'),
    );
    items[1].nativeElement.click();

    fixture.detectChanges();

    expect(component.value()).toEqual([
      { value: 'Value1' },
      { value: 'Value2' },
    ]);
    expect(component.textInput()).toBe('Label1, Label2');
    expect(
      component.selectItems.emit,
      'El evento selectItems debe lanzarse',
    ).toHaveBeenCalledWith([
      {
        label: 'Label1',
        value: { value: 'Value1' },
        selected: true,
      },
      {
        label: 'Label2',
        value: { value: 'Value2' },
        selected: true,
      },
    ]);

    fixture.detectChanges();

    items = fixture.debugElement.queryAll(
      By.css('.ddr-dropdown__panel-items ul li'),
    );
    items[1].nativeElement.click();

    fixture.detectChanges();

    expect(component.value()).toEqual([{ value: 'Value1' }]);
    expect(component.textInput()).toBe('Label1');
    expect(
      component.selectItems.emit,
      'El evento selectItems debe lanzarse',
    ).toHaveBeenCalledWith([
      {
        label: 'Label1',
        value: { value: 'Value1' },
        selected: true,
      },
    ]);

    fixture.detectChanges();

    items = fixture.debugElement.queryAll(
      By.css('.ddr-dropdown__panel-items ul li'),
    );
    items[0].nativeElement.click();

    fixture.detectChanges();

    expect(component.value()).toEqual([]);
    expect(component.textInput()).toBe('');
    expect(
      component.selectItems.emit,
      'El evento selectItems debe lanzarse',
    ).toHaveBeenCalledWith([]);
  });

  it('elements should be selected using checkbox', async () => {
    const inputGroup = fixture.debugElement.query(
      By.directive(DdrInputGroupComponent),
    );
    inputGroup.triggerEventHandler('action');

    await new Promise((r) => setTimeout(r, 150));

    const panelItems = fixture.debugElement.query(
      By.css('.ddr-dropdown__panel-items'),
    );

    fixture.detectChanges();
    expect(panelItems).not.toBeNull();

    vi.spyOn(component.selectItems, 'emit');

    const firstElement = fixture.debugElement.query(
      By.css(
        '.ddr-dropdown__panel-items ul li:nth-child(1) .ddr-checkbox__container--input',
      ),
    );
    firstElement.nativeElement.click();

    expect(component.value()).toEqual([{ value: 'Value1' }]);
    expect(component.textInput()).toBe('Label1');
    expect(
      component.selectItems.emit,
      'El evento selectItems debe lanzarse',
    ).toHaveBeenCalledWith([
      {
        label: 'Label1',
        value: { value: 'Value1' },
        selected: true,
      },
    ]);

    const secondElement = fixture.debugElement.query(
      By.css(
        '.ddr-dropdown__panel-items ul li:nth-child(2) .ddr-checkbox__container--input',
      ),
    );
    secondElement.nativeElement.click();

    expect(component.value()).toEqual([
      { value: 'Value1' },
      { value: 'Value2' },
    ]);
    expect(component.textInput()).toBe('Label1, Label2');
    expect(
      component.selectItems.emit,
      'El evento selectItems debe lanzarse',
    ).toHaveBeenCalledWith([
      {
        label: 'Label1',
        value: { value: 'Value1' },
        selected: true,
      },
      {
        label: 'Label2',
        value: { value: 'Value2' },
        selected: true,
      },
    ]);

    secondElement.nativeElement.click();

    expect(component.value()).toEqual([{ value: 'Value1' }]);
    expect(component.textInput()).toBe('Label1');
    expect(
      component.selectItems.emit,
      'El evento selectItems debe lanzarse',
    ).toHaveBeenCalledWith([
      {
        label: 'Label1',
        value: { value: 'Value1' },
        selected: true,
      },
    ]);
    firstElement.nativeElement.click();

    expect(component.value()).toEqual([]);
    expect(component.textInput()).toBe('');
    expect(
      component.selectItems.emit,
      'El evento selectItems debe lanzarse',
    ).toHaveBeenCalledWith([]);
  });

  it('clean values', () => {
    vi.spyOn(component.selectItems, 'emit');

    component.value.set([{ value: 'Value1' }, { value: 'Value2' }]);
    fixture.detectChanges();

    expect(component.value()).toEqual([
      { value: 'Value1' },
      { value: 'Value2' },
    ]);
    expect(component.textInput()).toBe('Label1, Label2');
    fixture.detectChanges();

    component.value.set([]);
    fixture.detectChanges();

    expect(component.value()).toEqual([]);
    expect(component.textInput()).toBe('');
    fixture.detectChanges();
  });

  describe('inputs y selección', () => {
    const inner = () => fixture.debugElement.query(By.directive(DdrDropdownComponent)).componentInstance as DdrDropdownComponent<any>;
    const set = (inputs: Record<string, unknown>) => {
      for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
      fixture.detectChanges();
    };

    it('should pass its inputs to the inner dropdown', () => {
      set({
        showFilter: false, label: 'Lenguajes', name: 'langs', inline: true, orientation: 'top',
        disabled: true, placeholder: 'Elige', required: true, modalOptions: true, transparent: true,
        tooltipText: 'Ayuda', ariaLabel: 'Lenguajes favoritos',
      });

      expect(inner().showFilter(), 'showFilter').toBe(false);
      expect(inner().label(), 'label').toBe('Lenguajes');
      expect(inner().name(), 'name').toBe('langs');
      expect(inner().inline(), 'inline').toBe(true);
      expect(inner().orientation(), 'orientation').toBe('top');
      expect(inner().disabled(), 'disabled').toBe(true);
      expect(inner().placeholder(), 'placeholder').toBe('Elige');
      expect(inner().required(), 'required').toBe(true);
      expect(inner().modalOptions(), 'modalOptions').toBe(true);
      expect(inner().transparent(), 'transparent').toBe(true);
      expect(inner().tooltipText(), 'tooltipText').toBe('Ayuda');
      expect(inner().ariaLabel(), 'ariaLabel').toBe('Lenguajes favoritos');
    });

    it('should keep the options open and allow deselecting', () => {
      expect(inner().closeOnSelect(), 'No debe cerrarse al seleccionar').toBe(false);
      expect(inner().allowDeselect(), 'Debe permitir deseleccionar').toBe(true);
      expect(inner().showFilter(), 'Filtro visible por defecto').toBe(true);
      expect(inner().orientation(), 'Orientación bottom por defecto').toBe('bottom');
    });

    it('should mark the selected options using compareFn', () => {
      component.value.set([{ value: 'Value4' }]);
      fixture.detectChanges();

      expect(component.optionsDropdown().map(o => o.selected), 'Solo la cuarta opción está seleccionada')
        .toEqual([false, false, false, true]);
      expect(component.optionsSelected().map(o => o.label), 'Opciones seleccionadas').toEqual(['Label4']);
    });

    it('should add and remove values and emit selectItems with the selected options', () => {
      const emitted: string[][] = [];
      component.selectItems.subscribe(items => emitted.push(items.map(i => i.label)));

      component.onSelectItem({ label: 'Label1', value: { value: 'Value1' }, selected: true });
      fixture.detectChanges();
      component.onSelectItem({ label: 'Label3', value: { value: 'Value3' }, selected: true });
      fixture.detectChanges();

      expect(component.value(), 'Deben añadirse los valores').toEqual([{ value: 'Value1' }, { value: 'Value3' }]);
      expect(component.textInput(), 'El texto muestra las etiquetas seleccionadas').toBe('Label1, Label3');

      component.onSelectItem({ label: 'Label1', value: { value: 'Value1' }, selected: false });
      fixture.detectChanges();

      expect(component.value(), 'Debe quitarse el valor deseleccionado').toEqual([{ value: 'Value3' }]);
      expect(emitted, 'selectItems emite las opciones seleccionadas en cada cambio')
        .toEqual([['Label1'], ['Label1', 'Label3'], ['Label3']]);
      expect(inner().dirtyInput(), 'El dropdown debe quedar marcado como modificado').toBe(true);
    });

    it('should show the labels untranslated when translate is false', () => {
      set({ translate: false });
      component.value.set([{ value: 'Value2' }]);
      fixture.detectChanges();

      expect(component.textInput(), 'Debe mostrarse la etiqueta tal cual').toBe('Label2');
      expect(inner().translate(), 'translate debe pasar al dropdown').toBe(false);
    });

    it('should show an empty text without values', () => {
      component.value.set([]);
      fixture.detectChanges();

      expect(component.textInput(), 'Sin valores el texto está vacío').toBe('');
    });
  });
});
