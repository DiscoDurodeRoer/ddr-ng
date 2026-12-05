import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrRadioComponent } from './ddr-radio.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';

describe('DdrRadioComponent', () => {
    let fixture: ComponentFixture<DdrRadioComponent<string>>;
    let component: DdrRadioComponent<string>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [
                DdrTranslatePipe,
                DdrRadioComponent
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(DdrRadioComponent<string>);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('options', [
            { label: 'Java', value: 'java', selected: false },
            { label: 'Angular', value: 'angular', selected: false },
            { label: 'NestJS', value: 'nestjs', selected: false },
            { label: 'Javascript', value: 'javascript', selected: false },
            { label: 'C', value: 'c', selected: false },
            { label: 'C++', value: 'cpp', selected: false }
        ]);
        expect(component.options().length).toBe(6);
    });

    it('should click radio', () => {
        fixture.detectChanges();


        vi.spyOn(component.clickRadio, "emit");

        let firstRadio = fixture.debugElement.query(By.css('.ddr-radio__container:nth-child(1) .ddr-radio__container--input'));
        firstRadio.triggerEventHandler('click');
        fixture.detectChanges();

        expect(component.clickRadio.emit, 'El evento clickRadio debe lanzarse').toHaveBeenCalledWith('java');
        expect(component.value()).toBe('java');

        let secondRadio = fixture.debugElement.query(By.css('.ddr-radio__container:nth-child(2) .ddr-radio__container--input'));
        secondRadio.triggerEventHandler('click');
        fixture.detectChanges();

        expect(component.clickRadio.emit, 'El evento clickRadio debe lanzarse').toHaveBeenCalledWith('angular');
        expect(component.value()).toBe('angular');

    });

    it('should not call event with same value', () => {
        fixture.detectChanges();


        const spy = vi.spyOn(component.clickRadio, "emit");

        let firstRadio = fixture.debugElement.query(By.css('.ddr-radio__container:nth-child(1) .ddr-radio__container--input'));
        firstRadio.triggerEventHandler('click');
        fixture.detectChanges();

        expect(component.clickRadio.emit, 'El evento clickRadio debe lanzarse').toHaveBeenCalledWith('java');
        expect(component.value()).toBe('java');

        spy.mockClear();

        firstRadio.triggerEventHandler('click');
        fixture.detectChanges();

        expect(component.clickRadio.emit, 'El evento clickRadio no debe lanzarse').toHaveBeenCalledTimes(0);
        expect(component.value()).toBe('java');

    });

    it('option should be selected by value', () => {
        component.value.set('java');
        fixture.detectChanges();

        let firstRadio = fixture.debugElement.query(By.css('.ddr-radio__container:nth-child(1) .ddr-radio__container--input--active'));
        fixture.detectChanges();
        expect(firstRadio).not.toBeNull();
        expect(component.value()).toBe('java');

    });

    it('should deselect the previous option when the value changes from outside', () => {
        component.value.set('java');
        fixture.detectChanges();
        component.value.set('angular');
        fixture.detectChanges();

        const active = fixture.nativeElement.querySelectorAll('.ddr-radio__container--input--active');
        expect(active.length, 'Solo debe haber una opción seleccionada').toBe(1);
        expect(component.options().filter(o => o.selected).map(o => o.value), 'Debe quedar seleccionada la nueva').toEqual(['angular']);

        component.value.set(null);
        fixture.detectChanges();
        expect(component.options().some(o => o.selected), 'Con null no queda ninguna seleccionada').toBe(false);
    });

    it('should select falsy values', () => {
        fixture.componentRef.setInput('options', [
            { label: 'Vacío', value: '' },
            { label: 'Java', value: 'java' },
        ]);
        component.value.set('');
        fixture.detectChanges();
        expect(component.options()[0].selected, 'El valor vacío debe seleccionarse').toBe(true);
    });

    it('should apply the inline layout and show the label', () => {
        fixture.componentRef.setInput('label', 'Lenguaje');
        fixture.detectChanges();

        const root = fixture.nativeElement.querySelector('.ddr-radio') as HTMLElement;
        expect(root.classList.contains('flex-column'), 'En columna por defecto').toBe(true);
        expect(fixture.nativeElement.querySelector('.ddr-radio__label')?.textContent, 'Debe mostrarse el label').toContain('Lenguaje');

        fixture.componentRef.setInput('inline', true);
        fixture.detectChanges();

        expect(root.classList.contains('flex-row'), 'En fila con inline').toBe(true);
        expect(fixture.nativeElement.querySelector('.ddr-radio__label--inline'), 'Label en línea').not.toBeNull();
    });
});

describe('DdrRadioComponent con objetos (compareFn)', () => {
    interface Lang { id: number; name: string }
    let fixture: ComponentFixture<DdrRadioComponent<Lang>>;
    let component: DdrRadioComponent<Lang>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [DdrRadioComponent] }).compileComponents();

        fixture = TestBed.createComponent(DdrRadioComponent<Lang>);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('options', [
            { label: 'Java', value: { id: 1, name: 'Java' } },
            { label: 'Angular', value: { id: 2, name: 'Angular' } },
        ]);
        fixture.componentRef.setInput('compareFn', (a: Lang, b: Lang) => a?.id === b?.id);
    });

    it('should select the option whose value matches with compareFn', () => {
        // Otra referencia con el mismo id
        component.value.set({ id: 2, name: 'Angular' });
        fixture.detectChanges();

        const active = fixture.nativeElement.querySelectorAll('.ddr-radio__container--input--active');
        expect(active.length, 'Debe seleccionarse una opción').toBe(1);
        expect(component.options()[1].selected, 'Debe seleccionarse la opción con el mismo id').toBe(true);
    });
});
