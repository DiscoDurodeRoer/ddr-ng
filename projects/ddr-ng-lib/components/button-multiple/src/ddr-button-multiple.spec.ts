import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { form, FormField } from '@angular/forms/signals';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrButtonSelectable } from 'ddr-ng/models';
import { DdrButtonComponent } from 'ddr-ng/components/button';
import { DdrButtonMultipleComponent } from './ddr-button-multiple.component';

const BUTTONS: DdrButtonSelectable[] = [
    { value: 'day', text: 'Día', icon: 'fa-solid fa-sun', tooltipText: 'Vista día' },
    { value: 'week', text: 'Semana' },
    { value: 'month', text: 'Mes', iconPosition: 'right', icon: 'fa-solid fa-calendar' },
];

@Component({
    imports: [DdrButtonMultipleComponent],
    template: `<ddr-button-multiple [buttons]="buttons" [showSelectedButton]="true" [(value)]="selected" />`
})
class DdrButtonMultipleTwoWayHostComponent {
    readonly buttons = BUTTONS;
    readonly selected = signal<string>('week');
}

@Component({
    imports: [DdrButtonMultipleComponent, FormField],
    template: `<ddr-button-multiple [buttons]="buttons" [showSelectedButton]="true" [formField]="viewForm.view" />`
})
class DdrButtonMultipleSignalFormHostComponent {
    readonly buttons = BUTTONS;
    readonly model = signal({ view: 'month' });
    readonly viewForm = form(this.model);
}

describe('DdrButtonMultipleComponent', () => {
    let fixture: ComponentFixture<DdrButtonMultipleComponent>;
    let component: DdrButtonMultipleComponent;

    const getButtons = () => fixture.debugElement.queryAll(By.css('ddr-button'));
    const getNativeButtons = (): HTMLButtonElement[] =>
        fixture.debugElement.queryAll(By.css('ddr-button button')).map(b => b.nativeElement);

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [
                DdrButtonMultipleComponent,
                DdrButtonMultipleTwoWayHostComponent,
                DdrButtonMultipleSignalFormHostComponent
            ],
            providers: [provideHttpClient(withXhr())]
        }).compileComponents();

        fixture = TestBed.createComponent(DdrButtonMultipleComponent);
        component = fixture.componentInstance;
    });

    it('should create', () => {
        fixture.componentRef.setInput('buttons', BUTTONS);
        fixture.detectChanges();
        expect(component, 'El componente debe crearse').toBeTruthy();
        expect(fixture.debugElement.query(By.css('.ddr-button-multiple')), 'Debe pintarse el contenedor .ddr-button-multiple').not.toBeNull();
    });

    describe('render', () => {
        it('should not render the container when there are no buttons', () => {
            fixture.detectChanges();

            expect(component.buttons(), 'Por defecto la lista de botones debe estar vacía').toEqual([]);
            expect(fixture.debugElement.query(By.css('.ddr-button-multiple')), 'No debe pintarse el contenedor sin botones').toBeNull();
        });

        it('should render one ddr-button per item', () => {
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.detectChanges();

            expect(getButtons().length, 'Debe pintarse un botón por elemento').toBe(3);
            const texts = getNativeButtons().map(b => b.querySelector('.btn-ddr--text')?.textContent?.trim());
            expect(texts, 'Los textos de los botones deben coincidir').toEqual(['Día', 'Semana', 'Mes']);
        });

        it('should apply first, intermediate and last classes', () => {
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.detectChanges();
            const [first, middle, last] = getButtons().map(b => b.nativeElement as HTMLElement);

            expect(first.classList.contains('ddr-button-multiple__first-button'), 'El primero debe tener la clase __first-button').toBe(true);
            expect(first.classList.contains('ddr-button-multiple__last-button'), 'El primero no debe tener la clase __last-button').toBe(false);
            expect(middle.classList.contains('ddr-button-multiple__intermediate-button'), 'El intermedio debe tener la clase __intermediate-button').toBe(true);
            expect(middle.classList.contains('ddr-button-multiple__first-button'), 'El intermedio no debe tener la clase __first-button').toBe(false);
            expect(last.classList.contains('ddr-button-multiple__last-button'), 'El último debe tener la clase __last-button').toBe(true);
            expect(last.classList.contains('ddr-button-multiple__intermediate-button'), 'El último no debe tener la clase __intermediate-button').toBe(false);
        });

        it('should apply only first and last classes with two buttons', () => {
            fixture.componentRef.setInput('buttons', BUTTONS.slice(0, 2));
            fixture.detectChanges();
            const [first, last] = getButtons().map(b => b.nativeElement as HTMLElement);

            expect(first.classList.contains('ddr-button-multiple__first-button'), 'El primero debe tener la clase __first-button').toBe(true);
            expect(last.classList.contains('ddr-button-multiple__last-button'), 'El último debe tener la clase __last-button').toBe(true);
            expect(fixture.debugElement.query(By.css('.ddr-button-multiple__intermediate-button')), 'No debe haber botones intermedios').toBeNull();
        });

        it('should render a single button without position classes', () => {
            fixture.componentRef.setInput('buttons', [BUTTONS[0]]);
            fixture.detectChanges();
            const buttons = getButtons();
            const host = buttons[0].nativeElement as HTMLElement;

            expect(buttons.length, 'Debe pintarse un único botón').toBe(1);
            expect(host.classList.contains('ddr-button-multiple__first-button'), 'No debe tener la clase __first-button').toBe(false);
            expect(host.classList.contains('ddr-button-multiple__last-button'), 'No debe tener la clase __last-button').toBe(false);
        });

        it('should pass icon and iconPosition to each ddr-button (left by default)', () => {
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.detectChanges();
            const [first, , last] = getButtons().map(b => b.componentInstance as DdrButtonComponent);

            expect(first.icon(), 'Debe pasarse el icono').toBe('fa-solid fa-sun');
            expect(first.iconPosition(), 'La posición del icono por defecto debe ser left').toBe('left');
            expect(last.iconPosition(), 'Debe pasarse la posición del icono indicada').toBe('right');
            expect(first.tooltipText(), 'Debe pasarse el tooltip').toBe('Vista día');
        });
    });

    describe('inputs', () => {
        it('should pass medium size by default and custom size to ddr-button', () => {
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.detectChanges();
            expect(getButtons().every(b => (b.componentInstance as DdrButtonComponent).size() === 'medium'), 'El tamaño por defecto debe ser medium').toBe(true);

            fixture.componentRef.setInput('size', 'large');
            fixture.detectChanges();
            expect(getNativeButtons().every(b => b.classList.contains('btn-ddr--large')), 'Todos los botones deben tener tamaño large').toBe(true);
        });

        it('should pass transparent to ddr-button', () => {
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.detectChanges();
            expect(getNativeButtons().some(b => b.classList.contains('btn-ddr--transparent')), 'Por defecto no debe ser transparente').toBe(false);

            fixture.componentRef.setInput('transparent', true);
            fixture.detectChanges();
            expect(getNativeButtons().every(b => b.classList.contains('btn-ddr--transparent')), 'Todos los botones deben ser transparentes').toBe(true);
        });

        it('should disable the buttons marked as disabled', () => {
            fixture.componentRef.setInput('buttons', [BUTTONS[0], { ...BUTTONS[1], disabled: true }, BUTTONS[2]]);
            fixture.detectChanges();
            const natives = getNativeButtons();

            expect(natives[0].disabled, 'El primer botón no debe estar deshabilitado').toBe(false);
            expect(natives[1].disabled, 'El segundo botón debe estar deshabilitado').toBe(true);
            expect(natives[2].disabled, 'El tercer botón no debe estar deshabilitado').toBe(false);
        });

        it('should not mark any button as selected when showSelectedButton is false', () => {
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.componentRef.setInput('value', 'week');
            fixture.detectChanges();

            expect(fixture.debugElement.query(By.css('.ddr-button-multiple__selected')), 'Ningún botón debe marcarse como seleccionado').toBeNull();
        });

        it('should mark the button whose value matches as selected', () => {
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.componentRef.setInput('showSelectedButton', true);
            fixture.componentRef.setInput('value', 'week');
            fixture.detectChanges();

            const selected = fixture.debugElement.queryAll(By.css('.ddr-button-multiple__selected'));
            expect(selected.length, 'Solo un botón debe estar seleccionado').toBe(1);
            expect(selected[0], 'El botón seleccionado debe ser el segundo').toBe(getButtons()[1]);
        });

        it('should mark the single button as selected when its value matches', () => {
            fixture.componentRef.setInput('buttons', [BUTTONS[0]]);
            fixture.componentRef.setInput('showSelectedButton', true);
            fixture.componentRef.setInput('value', 'day');
            fixture.detectChanges();

            expect((getButtons()[0].nativeElement as HTMLElement).classList.contains('ddr-button-multiple__selected'), 'El botón único debe estar seleccionado').toBe(true);
        });
    });

    describe('ngOnInit', () => {
        it('should select the first button when showSelectedButton is true and value is empty', () => {
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.componentRef.setInput('showSelectedButton', true);
            fixture.detectChanges();

            expect(component.value(), 'Debe seleccionarse el valor del primer botón').toBe('day');
            expect((getButtons()[0].nativeElement as HTMLElement).classList.contains('ddr-button-multiple__selected'), 'El primer botón debe estar seleccionado').toBe(true);
        });

        it('should keep the initial value when it is not empty', () => {
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.componentRef.setInput('showSelectedButton', true);
            fixture.componentRef.setInput('value', 'month');
            fixture.detectChanges();

            expect(component.value(), 'Debe mantenerse el valor inicial').toBe('month');
        });

        it('should not select anything when showSelectedButton is false', () => {
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.detectChanges();

            expect(component.value(), 'El valor debe seguir vacío').toBe('');
        });

        it('should not fail when showSelectedButton is true and there are no buttons', () => {
            fixture.componentRef.setInput('showSelectedButton', true);
            fixture.detectChanges();

            expect(component.value(), 'El valor debe seguir vacío').toBe('');
        });

        it('should select the first button when buttons are set after init with showSelectedButton and empty value', () => {
            fixture.componentRef.setInput('showSelectedButton', true);
            fixture.detectChanges();
            expect(component.value(), 'Sin botones el valor debe seguir vacío').toBe('');

            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.detectChanges();

            expect(component.value(), 'Debe seleccionarse el primer botón al llegar los botones').toBe('day');
            expect((getButtons()[0].nativeElement as HTMLElement).classList.contains('ddr-button-multiple__selected'), 'El primer botón debe estar seleccionado').toBe(true);
        });

        it('should not overwrite a non empty value when buttons are set after init', () => {
            fixture.componentRef.setInput('showSelectedButton', true);
            fixture.componentRef.setInput('value', 'month');
            fixture.detectChanges();

            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.detectChanges();

            expect(component.value(), 'Debe mantenerse el valor indicado').toBe('month');
        });

        it('should not reselect the first button when buttons change after the user chose another', () => {
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.componentRef.setInput('showSelectedButton', true);
            fixture.detectChanges();

            getNativeButtons()[1].click();
            fixture.detectChanges();
            fixture.componentRef.setInput('buttons', BUTTONS.map(button => ({ ...button })));
            fixture.detectChanges();

            expect(component.value(), 'Debe mantenerse el botón elegido por el usuario').toBe('week');
        });

        it('should not select anything when buttons arrive after init with showSelectedButton false', () => {
            fixture.detectChanges();
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.detectChanges();

            expect(component.value(), 'El valor debe seguir vacío').toBe('');
        });

        it('should update the two-way bound value when buttons arrive after init', () => {
            @Component({
                imports: [DdrButtonMultipleComponent],
                template: `<ddr-button-multiple [buttons]="buttons()" [showSelectedButton]="true" [(value)]="selected" />`
            })
            class AsyncButtonsHostComponent {
                readonly buttons = signal<DdrButtonSelectable[]>([]);
                readonly selected = signal<string>('');
            }

            const hostFixture = TestBed.createComponent(AsyncButtonsHostComponent);
            hostFixture.detectChanges();
            expect(hostFixture.componentInstance.selected(), 'Sin botones el host debe seguir vacío').toBe('');

            hostFixture.componentInstance.buttons.set(BUTTONS);
            hostFixture.detectChanges();

            expect(hostFixture.componentInstance.selected(), 'El host debe recibir el valor del primer botón').toBe('day');
        });
    });

    describe('track', () => {
        it('should keep the DOM elements when buttons are recreated with the same values', () => {
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.detectChanges();
            const before = getNativeButtons();

            fixture.componentRef.setInput('buttons', BUTTONS.map(button => ({ ...button })));
            fixture.detectChanges();

            expect(getNativeButtons().length, 'Debe mantenerse el número de botones').toBe(before.length);
            getNativeButtons().forEach((button, index) => {
                expect(button, `El botón ${index} debe ser el mismo elemento`).toBe(before[index]);
            });
        });

        it('should update the content of reused buttons when their data changes', () => {
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.detectChanges();

            fixture.componentRef.setInput('buttons', BUTTONS.map(button => ({ ...button, text: `${button.text}!` })));
            fixture.detectChanges();

            const texts = getNativeButtons().map(b => b.querySelector('.btn-ddr--text')?.textContent?.trim());
            expect(texts, 'Deben actualizarse los textos').toEqual(['Día!', 'Semana!', 'Mes!']);
        });
    });

    describe('outputs and model', () => {
        it('should emit action and update value when a button is clicked', () => {
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.detectChanges();
            vi.spyOn(component.action, 'emit');

            getNativeButtons()[2].click();
            fixture.detectChanges();

            expect(component.action.emit, 'El evento action debe lanzarse con el botón pulsado').toHaveBeenCalledWith(BUTTONS[2]);
            expect(component.value(), 'El valor debe ser el del botón pulsado').toBe('month');
        });

        it('should emit action when the single button is clicked', () => {
            fixture.componentRef.setInput('buttons', [BUTTONS[1]]);
            fixture.detectChanges();
            vi.spyOn(component.action, 'emit');

            getNativeButtons()[0].click();
            fixture.detectChanges();

            expect(component.action.emit, 'El evento action debe lanzarse con el botón único').toHaveBeenCalledWith(BUTTONS[1]);
            expect(component.value(), 'El valor debe ser el del botón único').toBe('week');
        });

        it('should move the selected class when another button is clicked', () => {
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.componentRef.setInput('showSelectedButton', true);
            fixture.detectChanges();

            getNativeButtons()[1].click();
            fixture.detectChanges();

            const hosts = getButtons().map(b => b.nativeElement as HTMLElement);
            expect(hosts[0].classList.contains('ddr-button-multiple__selected'), 'El primer botón ya no debe estar seleccionado').toBe(false);
            expect(hosts[1].classList.contains('ddr-button-multiple__selected'), 'El segundo botón debe estar seleccionado').toBe(true);
        });

        it('should not emit action nor change value when a disabled button is clicked', () => {
            fixture.componentRef.setInput('buttons', [BUTTONS[0], { ...BUTTONS[1], disabled: true }]);
            fixture.detectChanges();
            vi.spyOn(component.action, 'emit');

            getNativeButtons()[1].click();
            fixture.detectChanges();

            expect(component.action.emit, 'El evento action no debe lanzarse').not.toHaveBeenCalled();
            expect(component.value(), 'El valor no debe cambiar').toBe('');
        });

        it('should update the selected button when value is set from outside', () => {
            fixture.componentRef.setInput('buttons', BUTTONS);
            fixture.componentRef.setInput('showSelectedButton', true);
            fixture.detectChanges();

            component.value.set('month');
            fixture.detectChanges();

            expect((getButtons()[2].nativeElement as HTMLElement).classList.contains('ddr-button-multiple__selected'), 'El tercer botón debe estar seleccionado').toBe(true);
        });
    });

    describe('forms', () => {
        it('should support two-way binding with [(value)]', () => {
            const hostFixture = TestBed.createComponent(DdrButtonMultipleTwoWayHostComponent);
            hostFixture.detectChanges();
            const hosts = () => hostFixture.debugElement.queryAll(By.css('ddr-button'));

            expect((hosts()[1].nativeElement as HTMLElement).classList.contains('ddr-button-multiple__selected'), 'Debe seleccionarse el valor inicial del host').toBe(true);

            (hostFixture.debugElement.queryAll(By.css('ddr-button button'))[0].nativeElement as HTMLButtonElement).click();
            hostFixture.detectChanges();
            expect(hostFixture.componentInstance.selected(), 'El host debe recibir el nuevo valor').toBe('day');

            hostFixture.componentInstance.selected.set('month');
            hostFixture.detectChanges();
            expect((hosts()[2].nativeElement as HTMLElement).classList.contains('ddr-button-multiple__selected'), 'Debe reflejarse el valor cambiado desde el host').toBe(true);
        });

        it('should work with Signal Forms', () => {
            const hostFixture = TestBed.createComponent(DdrButtonMultipleSignalFormHostComponent);
            hostFixture.detectChanges();
            const hosts = () => hostFixture.debugElement.queryAll(By.css('ddr-button'));

            expect((hosts()[2].nativeElement as HTMLElement).classList.contains('ddr-button-multiple__selected'), 'Debe seleccionarse el valor inicial del formulario').toBe(true);

            (hostFixture.debugElement.queryAll(By.css('ddr-button button'))[1].nativeElement as HTMLButtonElement).click();
            hostFixture.detectChanges();
            expect(hostFixture.componentInstance.viewForm.view().value(), 'El formulario debe recibir el nuevo valor').toBe('week');
            expect(hostFixture.componentInstance.model().view, 'El modelo debe actualizarse').toBe('week');

            hostFixture.componentInstance.model.set({ view: 'day' });
            hostFixture.detectChanges();
            expect((hosts()[0].nativeElement as HTMLElement).classList.contains('ddr-button-multiple__selected'), 'Debe reflejarse el valor cambiado desde el modelo').toBe(true);
        });
    });
});
