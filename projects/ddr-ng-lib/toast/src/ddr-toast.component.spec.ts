import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { expect, describe, it, vi, beforeEach, afterEach } from 'vitest';
import { DdrOrientationToast, DdrToastStatus } from 'ddr-ng/types';
import { DdrToastComponent } from './ddr-toast.component';
import { DdrToast } from './bean/ddr-toast';

describe('DdrToastComponent', () => {
    let fixture: ComponentFixture<DdrToastComponent>;
    let component: DdrToastComponent;

    const toast = (title: string, status: DdrToastStatus = 'info'): DdrToast => ({
        title,
        message: `Mensaje ${title}`,
        status,
        rendered: true
    });

    const toastElements = () => fixture.debugElement.queryAll(By.css('.ddr-toast-container__ddr-toast'));
    const titles = () => toastElements().map(element =>
        element.query(By.css('.ddr-toast-container__ddr-toast__title__message')).nativeElement.textContent.trim());

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DdrToastComponent],
            providers: [provideNoopAnimations()]
        }).compileComponents();

        fixture = TestBed.createComponent(DdrToastComponent);
        component = fixture.componentInstance;
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('should render an empty container by default', () => {
        fixture.detectChanges();

        expect(fixture.debugElement.query(By.css('.ddr-toast-container')), 'Debe pintarse el contenedor').not.toBeNull();
        expect(toastElements().length, 'No debe haber toasts por defecto').toBe(0);
    });

    it('should apply the orientation modifier class', () => {
        const orientations: DdrOrientationToast[] = ['top-right', 'top-left', 'bottom-right', 'bottom-left'];

        for (const orientation of orientations) {
            component.orientation = orientation;
            // El componente es OnPush (por defecto en Angular 22) con propiedades planas: el servicio fuerza
            // siempre detectChanges sobre su ChangeDetectorRef, así que se replica aquí.
            component.changeDetectorRef.detectChanges();

            const container = fixture.debugElement.query(By.css('.ddr-toast-container')).nativeElement as HTMLElement;
            expect(container.classList, `Debe tener la clase ddr-toast-container--${orientation}`)
                .toContain(`ddr-toast-container--${orientation}`);
            expect(container.classList, 'Debe mantener la clase base').toContain('ddr-toast-container');
            orientations.filter(other => other !== orientation).forEach(other => {
                expect(container.classList, `No debe tener la clase ddr-toast-container--${other}`)
                    .not.toContain(`ddr-toast-container--${other}`);
            });
        }
    });

    it('should render title, message and status class of each toast', () => {
        component.toasts = [toast('Uno', 'info'), toast('Dos', 'warning'), toast('Tres', 'danger'), toast('Cuatro', 'success')];
        fixture.detectChanges();

        const elements = toastElements();
        expect(elements.length, 'Deben pintarse los 4 toasts').toBe(4);
        expect(titles(), 'Deben pintarse los títulos en orden').toEqual(['Uno', 'Dos', 'Tres', 'Cuatro']);
        expect(elements[0].query(By.css('.ddr-toast-container__ddr-toast__content')).nativeElement.textContent,
            'Debe pintarse el mensaje').toContain('Mensaje Uno');
        ['info', 'warning', 'danger', 'success'].forEach((status, index) => {
            expect(elements[index].nativeElement.classList, `El toast ${index} debe tener la clase de estado ${status}`)
                .toContain(`ddr-toast-container__ddr-toast--${status}`);
        });
    });

    it('should mark the toast as not rendered and remove it after 195ms when clicking close', () => {
        vi.useFakeTimers();
        component.toasts = [toast('Uno'), toast('Dos')];
        fixture.detectChanges();

        toastElements()[0].query(By.css('.bi-x')).triggerEventHandler('click');

        expect(component.toasts[0].rendered, 'El toast debe marcarse como no renderizado').toBe(false);
        expect(component.toasts.length, 'El toast no debe eliminarse antes de la animación').toBe(2);

        vi.advanceTimersByTime(194);
        expect(component.toasts.length, 'El toast no debe eliminarse antes de 195ms').toBe(2);

        vi.advanceTimersByTime(1);
        expect(component.toasts.length, 'El toast debe eliminarse a los 195ms').toBe(1);
        expect(titles(), 'Solo debe quedar el segundo toast').toEqual(['Dos']);
    });

    it('should remove the right toasts when closing them in reverse order', () => {
        vi.useFakeTimers();
        component.toasts = [toast('Uno'), toast('Dos'), toast('Tres')];
        fixture.detectChanges();

        toastElements()[2].query(By.css('.bi-x')).triggerEventHandler('click');
        toastElements()[1].query(By.css('.bi-x')).triggerEventHandler('click');
        vi.advanceTimersByTime(195);

        expect(titles(), 'Solo debe quedar el primer toast').toEqual(['Uno']);
    });

    it('should remove the right toasts when closing them in order within the animation time', () => {
        vi.useFakeTimers();
        component.toasts = [toast('Uno'), toast('Dos'), toast('Tres')];
        fixture.detectChanges();

        toastElements()[0].query(By.css('.bi-x')).triggerEventHandler('click');
        toastElements()[1].query(By.css('.bi-x')).triggerEventHandler('click');
        vi.advanceTimersByTime(195);

        expect(titles(), 'Solo debe quedar el tercer toast').toEqual(['Tres']);
    });

    it('should remove the toast only once when it is closed twice', () => {
        vi.useFakeTimers();
        component.toasts = [toast('Uno'), toast('Dos')];
        fixture.detectChanges();

        component.closeToast(0);
        component.closeToast(0);
        vi.advanceTimersByTime(195);

        expect(component.toasts.map(t => t.title), 'Cerrar dos veces el mismo toast no debe eliminar otro').toEqual(['Dos']);
    });

    it('should ignore a close request for a non existing index', () => {
        vi.useFakeTimers();
        component.toasts = [toast('Uno')];
        fixture.detectChanges();

        expect(() => component.closeToast(5), 'No debe fallar con un índice inexistente').not.toThrow();
        vi.advanceTimersByTime(195);

        expect(titles(), 'No debe eliminarse ningún toast').toEqual(['Uno']);
    });
});
