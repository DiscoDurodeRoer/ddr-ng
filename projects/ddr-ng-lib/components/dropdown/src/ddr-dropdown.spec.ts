import { DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DdrDropdownComponent } from './ddr-dropdown.component';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrButtonComponent } from 'ddr-ng/components/button';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { DdrClickOutsideDirective } from 'ddr-ng/directives/click-outside';
import { DdrCheckboxComponent } from 'ddr-ng/components/checkbox';
import { DdrInputGroupComponent } from 'ddr-ng/components/input-group';

describe('DdrDropdown', () => {
  let fixtureDropdownNumber: ComponentFixture<DdrDropdownComponent<number>>;
  let componentDropdownNumber: DdrDropdownComponent<number>;
  let inputGroupDropdownNumber: DebugElement;

  let fixtureDropdownObject: ComponentFixture<
    DdrDropdownComponent<{
      value: string;
    }>
  >;
  let componentDropdownObject: DdrDropdownComponent<{
    value: string;
  }>;
  let inputGroupDropdownObject: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        DdrButtonComponent,
        DdrInputGroupComponent,
        DdrCheckboxComponent,
        DdrTranslatePipe,
        DdrClickOutsideDirective,
        DdrDropdownComponent,
      ],
      providers: [provideHttpClient(withXhr())],
    }).compileComponents();

    fixtureDropdownNumber = TestBed.createComponent(
      DdrDropdownComponent<number>,
    );

    componentDropdownNumber = fixtureDropdownNumber.componentInstance;
    fixtureDropdownNumber.componentRef.setInput('options', [
      {
        label: 'Label1',
        value: 1,
      },
      {
        label: 'Label2',
        value: 2,
      },
      {
        label: 'Label3',
        value: 3,
      },
      {
        label: 'Label4',
        value: 4,
      },
    ]);

    fixtureDropdownNumber.detectChanges();

    inputGroupDropdownNumber = fixtureDropdownNumber.debugElement.query(
      By.directive(DdrInputGroupComponent),
    );

    fixtureDropdownObject = TestBed.createComponent(
      DdrDropdownComponent<{
        value: string;
      }>,
    );
    componentDropdownObject = fixtureDropdownObject.componentInstance;
    fixtureDropdownObject.componentRef.setInput('options', [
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
    fixtureDropdownObject.componentRef.setInput(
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
    fixtureDropdownObject.detectChanges();
    inputGroupDropdownObject = fixtureDropdownObject.debugElement.query(
      By.directive(DdrInputGroupComponent),
    );
  });

  it('element should be selected (numbers)', async () => {
    fixtureDropdownNumber.detectChanges();

    inputGroupDropdownNumber.triggerEventHandler('action');

    await new Promise((r) => setTimeout(r, 150));

    expect(componentDropdownNumber.showItems()).toBe(true);
    fixtureDropdownNumber.detectChanges();

    let panelItems = fixtureDropdownNumber.debugElement.query(
      By.css('.ddr-dropdown__panel-items'),
    );
    expect(panelItems).not.toBeNull();

    vi.spyOn(componentDropdownNumber.selectItem, 'emit');

    fixtureDropdownNumber.detectChanges();
    const firstElement = fixtureDropdownNumber.debugElement.query(
      By.css('.ddr-dropdown__panel-items ul li:first-child'),
    );
    firstElement.triggerEventHandler('click');

    expect(componentDropdownNumber.value()).toEqual(1);
    expect(componentDropdownNumber.valueShow()).toBe('Label1');
    expect(componentDropdownNumber.showItems()).toBe(false);

    expect(
      componentDropdownNumber.selectItem.emit,
      'El evento selectItem debe lanzarse',
    ).toHaveBeenCalledWith({
      label: 'Label1',
      value: 1,
      selected: true,
    });
  });

  it('element should be selected (objects)', async () => {
    fixtureDropdownObject.detectChanges();

    inputGroupDropdownObject.triggerEventHandler('action');

    await new Promise((r) => setTimeout(r, 150));

    expect(componentDropdownObject.showItems()).toBe(true);

    let panelItems = fixtureDropdownObject.debugElement.query(
      By.css('.ddr-dropdown__panel-items'),
    );
    expect(panelItems).not.toBeNull();

    vi.spyOn(componentDropdownObject.selectItem, 'emit');

    fixtureDropdownObject.detectChanges();
    const firstElement = fixtureDropdownObject.debugElement.query(
      By.css('.ddr-dropdown__panel-items ul li:first-child'),
    );
    firstElement.triggerEventHandler('click');
    fixtureDropdownObject.detectChanges();
    await fixtureDropdownObject.whenStable();
    fixtureDropdownObject.detectChanges();

    expect(componentDropdownObject.value()).toEqual({ value: 'Value1' });
    expect(componentDropdownObject.valueShow()).toBe('Label1');
    expect(componentDropdownObject.showItems()).toBe(false);

    expect(
      componentDropdownObject.selectItem.emit,
      'El evento selectItem debe lanzarse',
    ).toHaveBeenCalledWith({
      label: 'Label1',
      value: { value: 'Value1' },
      selected: true,
    });
  });

  it('should filter by text', async () => {
    fixtureDropdownObject.detectChanges();

    inputGroupDropdownObject.triggerEventHandler('action');
    await new Promise((r) => setTimeout(r, 150));
    expect(componentDropdownObject.showItems()).toBe(true);

    let panelItems = fixtureDropdownObject.debugElement.query(
      By.css('.ddr-dropdown__panel-items'),
    );
    fixtureDropdownObject.detectChanges();
    await fixtureDropdownObject.whenStable();
    fixtureDropdownObject.detectChanges();
    expect(panelItems).not.toBeNull();

    let inputFilter = fixtureDropdownObject.debugElement.query(
      By.css('.ddr-dropdown__panel-items--search--input'),
    );
    inputFilter.nativeElement.value = 'Label2';
    inputFilter.nativeElement.dispatchEvent(new Event('input'));
    fixtureDropdownObject.detectChanges();

    let firstElement = fixtureDropdownObject.debugElement.query(
      By.css('.ddr-dropdown__panel-items ul li:first-child'),
    );

    expect(firstElement).not.toBeNull();
    expect(componentDropdownObject.optionsShow()[0].label).toBe('Label2');
  });

  it('should not appear options when we filter', async () => {
    fixtureDropdownObject.detectChanges();

    inputGroupDropdownObject.triggerEventHandler('action');
    await new Promise((r) => setTimeout(r, 150));
    expect(componentDropdownObject.showItems()).toBe(true);

    let panelItems = fixtureDropdownObject.debugElement.query(
      By.css('.ddr-dropdown__panel-items'),
    );
    expect(panelItems).not.toBeNull();

    let inputFilter = fixtureDropdownObject.debugElement.query(
      By.css('.ddr-dropdown__panel-items--search--input'),
    );
    inputFilter.nativeElement.value = 'Label11';
    inputFilter.nativeElement.dispatchEvent(new Event('input'));
    fixtureDropdownObject.detectChanges();

    let firstElement = fixtureDropdownObject.debugElement.query(
      By.css('.ddr-dropdown__panel-items ul li:first-child'),
    );
    fixtureDropdownObject.detectChanges();
    expect(firstElement).toBeNull();
    expect(componentDropdownObject.optionsShow().length).toBe(0);
  });

  it('options panel should not appear', async () => {
    fixtureDropdownObject.detectChanges();

    fixtureDropdownObject.componentRef.setInput('disabled', true);
    inputGroupDropdownObject.triggerEventHandler('action');
    await new Promise((r) => setTimeout(r, 150));
    expect(componentDropdownObject.showItems()).toBe(false);
  });

  it('empty options', async () => {
    fixtureDropdownObject.detectChanges();

    fixtureDropdownObject.componentRef.setInput('options', []);
    fixtureDropdownObject.detectChanges();

    inputGroupDropdownObject.triggerEventHandler('action');

    await new Promise((r) => setTimeout(r, 150));

    expect(componentDropdownObject.showItems()).toBe(true);

    let panelItems = fixtureDropdownObject.debugElement.query(
      By.css('.ddr-dropdown__panel-items'),
    );
    expect(panelItems).not.toBeNull();

    let firstElement = fixtureDropdownObject.debugElement.query(
      By.css('.ddr-dropdown__panel-items ul li:first-child'),
    );

    expect(firstElement).toBeNull();
  });

  it('preload element', () => {
    fixtureDropdownObject.detectChanges();

    vi.spyOn(componentDropdownObject.selectItem, 'emit');

    componentDropdownObject.value.set({ value: 'Value2' });

    fixtureDropdownObject.detectChanges();

    expect(componentDropdownObject.value()).toEqual({ value: 'Value2' });
    expect(componentDropdownObject.valueShow()).toBe('Label2');
    expect(componentDropdownObject.showItems()).toBe(false);

    expect(
      componentDropdownObject.selectItem.emit,
      'El evento selectItem no debe lanzarse',
    ).not.toHaveBeenCalledWith({
      label: 'Label2',
      value: { value: 'Value2' },
    });
  });

  it('clean value', () => {
    fixtureDropdownObject.detectChanges();

    vi.spyOn(componentDropdownObject.selectItem, 'emit');

    componentDropdownObject.value.set({ value: 'Value2' });
    fixtureDropdownObject.detectChanges();

    expect(componentDropdownObject.value()).toEqual({ value: 'Value2' });
    expect(componentDropdownObject.valueShow()).toBe('Label2');
    expect(componentDropdownObject.showItems()).toBe(false);
    fixtureDropdownObject.detectChanges();

    componentDropdownObject.value.set(null);
    fixtureDropdownObject.detectChanges();

    expect(componentDropdownObject.value()).toEqual(null);
    expect(componentDropdownObject.valueShow()).toBe('');
    fixtureDropdownObject.detectChanges();
  });

  it('Modify value', () => {
    componentDropdownObject.value.set({ value: 'Value2' });

    expect(componentDropdownObject.value()).toEqual({ value: 'Value2' });
  });

  it('allowDeselect', async () => {
    fixtureDropdownObject.componentRef.setInput('allowDeselect', true);

    fixtureDropdownObject.detectChanges();

    vi.spyOn(componentDropdownObject.selectItem, 'emit');

    inputGroupDropdownObject.triggerEventHandler('action');
    await new Promise((r) => setTimeout(r, 150));
    expect(componentDropdownObject.showItems()).toBe(true);

    let panelItems = fixtureDropdownObject.debugElement.query(
      By.css('.ddr-dropdown__panel-items'),
    );
    expect(panelItems).not.toBeNull();

    fixtureDropdownObject.detectChanges();
    const firstElement = fixtureDropdownObject.debugElement.query(
      By.css('.ddr-dropdown__panel-items ul li:first-child'),
    );
    firstElement.triggerEventHandler('click');

    expect(componentDropdownObject.value()).toEqual({ value: 'Value1' });
    expect(componentDropdownObject.valueShow()).toBe('Label1');
    expect(componentDropdownObject.showItems()).toBe(false);

    expect(
      componentDropdownObject.selectItem.emit,
      'El evento selectItem debe lanzarse',
    ).toHaveBeenCalledWith({
      label: 'Label1',
      value: { value: 'Value1' },
      selected: true,
    });

    firstElement.triggerEventHandler('click');

    expect(componentDropdownObject.value()).toBeNull();

    expect(
      componentDropdownObject.selectItem.emit,
      'El evento selectItem debe lanzarse',
    ).toHaveBeenCalledWith({
      label: 'Label1',
      value: { value: 'Value1' },
      selected: false,
    });
  });
});

describe('DdrDropdown keyboard and ARIA', () => {
  let fixture: ComponentFixture<DdrDropdownComponent<number>>;
  let component: DdrDropdownComponent<number>;

  const trigger = (): HTMLInputElement =>
    fixture.nativeElement.querySelector('ddr-input-group input');
  const options = (): HTMLElement[] =>
    Array.from(fixture.nativeElement.querySelectorAll('li[role="option"]'));
  const press = (key: string, target: HTMLElement = trigger()) => {
    target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DdrDropdownComponent],
      providers: [provideHttpClient(withXhr())],
    }).compileComponents();

    fixture = TestBed.createComponent(DdrDropdownComponent<number>);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('options', [
      { label: 'One', value: 1 },
      { label: 'Two', value: 2, disabled: true },
      { label: 'Three', value: 3 },
    ]);
    fixture.componentRef.setInput('showFilter', false);
    fixture.componentRef.setInput('ariaLabel', 'Numbers');
    fixture.detectChanges();
  });

  it('should expose the trigger as a collapsed combobox', () => {
    expect(trigger().getAttribute('role'), 'El input debe ser un combobox').toBe('combobox');
    expect(trigger().getAttribute('aria-haspopup'), 'Debe indicar que abre un listbox').toBe('listbox');
    expect(trigger().getAttribute('aria-expanded'), 'Debe estar cerrado').toBe('false');
    expect(trigger().hasAttribute('aria-controls'), 'Cerrado no controla nada').toBe(false);
  });

  it('should open with ArrowDown and render a listbox with options', () => {
    press('ArrowDown');

    const listbox: HTMLElement = fixture.nativeElement.querySelector('ul[role="listbox"]');
    expect(component.showItems(), 'Debe abrirse el panel').toBe(true);
    expect(listbox, 'Debe pintarse el listbox').toBeTruthy();
    expect(listbox.getAttribute('aria-label'), 'El listbox debe tener nombre').toBe('Numbers');
    expect(trigger().getAttribute('aria-expanded'), 'Debe estar abierto').toBe('true');
    expect(trigger().getAttribute('aria-controls'), 'Debe controlar el listbox').toBe(listbox.id);
    expect(options().length, 'Debe haber tres opciones').toBe(3);
    expect(options()[1].getAttribute('aria-disabled'), 'La opción deshabilitada debe indicarlo').toBe('true');
    expect(trigger().getAttribute('aria-activedescendant'), 'La primera opción debe estar activa').toBe(options()[0].id);
  });

  it('should start on the selected option', () => {
    fixture.componentRef.setInput('value', 3);
    fixture.detectChanges();
    press('Enter');

    expect(component.activeIndex(), 'Debe activarse la opción seleccionada').toBe(2);
    expect(options()[2].getAttribute('aria-selected'), 'Debe marcarse como seleccionada').toBe('true');
  });

  it('should move with the arrows, Home and End wrapping around', () => {
    press('ArrowDown');
    press('ArrowDown');
    expect(component.activeIndex(), 'Flecha abajo avanza').toBe(1);
    press('End');
    expect(component.activeIndex(), 'End va a la última').toBe(2);
    press('ArrowDown');
    expect(component.activeIndex(), 'Desde la última vuelve a la primera').toBe(0);
    press('ArrowUp');
    expect(component.activeIndex(), 'Desde la primera va a la última').toBe(2);
    press('Home');
    expect(component.activeIndex(), 'Home va a la primera').toBe(0);
    expect(options()[0].classList.contains('ddr-dropdown__panel-items__item--focused'), 'Debe verse el foco').toBe(true);
  });

  it('should select the active option with Enter and return the focus', () => {
    vi.spyOn(component.selectItem, 'emit');
    press('ArrowDown');
    press('End');
    press('Enter');

    expect(component.value(), 'Debe seleccionarse la opción activa').toBe(3);
    expect(component.selectItem.emit, 'Debe emitirse selectItem').toHaveBeenCalled();
    expect(component.showItems(), 'Debe cerrarse el panel').toBe(false);
    expect(document.activeElement, 'El foco debe volver al input').toBe(trigger());
  });

  it('should not select a disabled option', () => {
    press('ArrowDown');
    press('ArrowDown');
    press(' ');

    expect(component.value(), 'No debe seleccionarse la opción deshabilitada').toBeNull();
    expect(component.showItems(), 'El panel sigue abierto').toBe(true);
  });

  it('should close with Escape', () => {
    press('ArrowDown');
    press('Escape');

    expect(component.showItems(), 'Debe cerrarse el panel').toBe(false);
    expect(trigger().getAttribute('aria-expanded'), 'Debe indicar que está cerrado').toBe('false');
    expect(document.activeElement, 'El foco debe volver al input').toBe(trigger());
  });

  it('should not open when disabled', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    press('ArrowDown');

    expect(component.showItems(), 'Deshabilitado no debe abrirse').toBe(false);
  });

  it('should point the filter to the active option', () => {
    fixture.componentRef.setInput('showFilter', true);
    fixture.detectChanges();
    press('ArrowDown');

    const filter: HTMLInputElement = fixture.nativeElement.querySelector('.ddr-dropdown__panel-items--search--input');
    expect(filter.getAttribute('aria-activedescendant'), 'El filtro debe apuntar a la opción activa').toBe(options()[0].id);
    expect(trigger().hasAttribute('aria-activedescendant'), 'Con filtro, el input no lleva activedescendant').toBe(false);

    press('ArrowDown', filter);
    expect(filter.getAttribute('aria-activedescendant'), 'Las flechas funcionan desde el filtro').toBe(options()[1].id);
  });
});
