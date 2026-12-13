import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, beforeEach } from 'vitest';
import { DdrSpinnerBlockDirective } from './ddr-spinner-block.directive';

@Component({
    imports: [DdrSpinnerBlockDirective],
    template: `
        <div class="host-block" ddrSpinnerBlock [spinnerShow]="show()" [spinnerPathImg]="pathImg()" [spinnerLabel]="label()" [spinnerSize]="size()">
            <span class="host-content">Contenido bloqueado</span>
        </div>
    `
})
class SpinnerBlockHostComponent {
    readonly show = signal<boolean>(false);
    readonly pathImg = signal<string>('');
    readonly label = signal<string>('spinner.loading');
    readonly size = signal<'small' | 'medium' | 'large'>('large');
}

describe('DdrSpinnerBlockDirective', () => {
    let fixture: ComponentFixture<SpinnerBlockHostComponent>;
    let host: SpinnerBlockHostComponent;

    const block = () => fixture.debugElement.query(By.css('.host-block')).nativeElement as HTMLElement;
    const spinners = () => Array.from(fixture.nativeElement.querySelectorAll('ddr-spinner')) as HTMLElement[];

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [SpinnerBlockHostComponent]
        }).compileComponents();

        fixture = TestBed.createComponent(SpinnerBlockHostComponent);
        host = fixture.componentInstance;
    });

    it('should not render the spinner by default', () => {
        fixture.detectChanges();

        expect(fixture.debugElement.query(By.directive(DdrSpinnerBlockDirective)), 'La directiva debe aplicarse').not.toBeNull();
        expect(spinners().length, 'No debe pintarse el spinner con spinnerShow a false').toBe(0);
    });

    it('should render an embedded spinner inside the element when spinnerShow is true', () => {
        host.show.set(true);
        fixture.detectChanges();

        expect(spinners().length, 'Debe pintarse un spinner').toBe(1);
        expect(spinners()[0].parentElement, 'El spinner debe insertarse dentro del elemento').toBe(block());
        expect(block().querySelector('.host-content'), 'Debe mantenerse el contenido original').not.toBeNull();
        const container = spinners()[0].querySelector('.ddr-spinner') as HTMLElement;
        expect(container.classList, 'El spinner debe ser embebido').toContain('ddr-spinner--overlay-embedded');
        expect(container.classList, 'El spinner no debe ser de overlay completo').not.toContain('ddr-spinner--overlay');
        expect(spinners()[0].querySelector('.ddr-spinner__spinner-default'), 'Debe pintarse el spinner por defecto').not.toBeNull();
    });

    it('should remove the spinner when spinnerShow goes back to false', () => {
        host.show.set(true);
        fixture.detectChanges();

        host.show.set(false);
        fixture.detectChanges();

        expect(spinners().length, 'El spinner debe eliminarse').toBe(0);
        expect(block().querySelector('.host-content'), 'Debe mantenerse el contenido original').not.toBeNull();
    });

    it('should render a single spinner when toggling several times', () => {
        for (const value of [true, false, true, true]) {
            host.show.set(value);
            fixture.detectChanges();
        }

        expect(spinners().length, 'Solo debe haber un spinner').toBe(1);
    });

    it('should use spinnerPathImg as image of the spinner', () => {
        host.pathImg.set('/img/spinner.gif');
        host.show.set(true);
        fixture.detectChanges();

        const img = spinners()[0].querySelector('img');
        expect(img, 'Debe pintarse la imagen').not.toBeNull();
        expect(img!.getAttribute('src'), 'La imagen debe usar spinnerPathImg').toBe('/img/spinner.gif');
    });

    it('should update the image when spinnerPathImg changes while visible', () => {
        host.show.set(true);
        fixture.detectChanges();
        const spinnerBefore = spinners()[0];

        host.pathImg.set('/img/spinner.gif');
        fixture.detectChanges();

        expect(spinners().length, 'Debe seguir habiendo un único spinner').toBe(1);
        expect(spinners()[0], 'No debe recrearse el spinner').toBe(spinnerBefore);
        const img = spinners()[0].querySelector('img');
        expect(img, 'Debe pintarse la nueva imagen').not.toBeNull();
        expect(img!.getAttribute('src'), 'La imagen debe actualizarse').toBe('/img/spinner.gif');
    });

    it('should position the element and give it height while the spinner is shown', () => {
        host.show.set(true);
        fixture.detectChanges();

        expect(block().classList, 'Debe añadirse la clase ddr-spinner-block').toContain('ddr-spinner-block');
        expect(block().classList, 'Un elemento estático debe posicionarse').toContain('ddr-spinner-block--relative');

        host.show.set(false);
        fixture.detectChanges();

        expect(block().classList, 'Debe quitarse la clase ddr-spinner-block').not.toContain('ddr-spinner-block');
        expect(block().classList, 'Debe quitarse la clase de posicionamiento').not.toContain('ddr-spinner-block--relative');
    });

    it('should not change the position of an already positioned element', () => {
        block().style.position = 'absolute';
        host.show.set(true);
        fixture.detectChanges();

        expect(block().classList, 'No debe forzarse position relative').not.toContain('ddr-spinner-block--relative');
    });

    it('should pass spinnerLabel and spinnerSize to the spinner', () => {
        host.label.set('Cargando listado');
        host.size.set('medium');
        host.show.set(true);
        fixture.detectChanges();

        expect(spinners()[0].querySelector('.visually-hidden')!.textContent!.trim(), 'Debe usarse spinnerLabel').toBe('Cargando listado');
        expect(spinners()[0].querySelector('.ddr-spinner__spinner-default--medium'), 'Debe usarse spinnerSize').not.toBeNull();

        host.label.set('Otro texto');
        fixture.detectChanges();
        expect(spinners()[0].querySelector('.visually-hidden')!.textContent!.trim(), 'Debe actualizarse con el spinner visible').toBe('Otro texto');
    });
});
