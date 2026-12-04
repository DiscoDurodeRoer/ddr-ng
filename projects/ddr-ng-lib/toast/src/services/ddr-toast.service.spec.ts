import { Component, inject } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { expect, describe, it, vi, beforeEach, afterEach } from 'vitest';
import { DdrToastService } from './ddr-toast.service';

@Component({
    providers: [DdrToastService],
    template: `<span class="host-toast">Host</span>`
})
class ToastHostComponent {
    readonly toastService: DdrToastService = inject(DdrToastService);
}

describe('DdrToastService', () => {
    let fixture: ComponentFixture<ToastHostComponent>;
    let service: DdrToastService;
    let toastRoot: HTMLElement;

    const container = () => toastRoot.querySelector('.ddr-toast-container') as HTMLElement | null;
    const toastElements = () => Array.from(toastRoot.querySelectorAll('.ddr-toast-container__ddr-toast')) as HTMLElement[];
    const titles = () => toastElements().map(element =>
        element.querySelector('.ddr-toast-container__ddr-toast__title__message')?.textContent?.trim());

    /**
     * Avanza los timers y deja terminar la animación de salida (noop) del toast. Cuando el toast se cierra por
     * timeout su estado sigue siendo 'visible' al eliminarlo, así que la retirada del DOM depende de que termine
     * la transición 'visible => void', que el motor de animaciones resuelve en una microtarea.
     */
    const advance = async (ms: number) => {
        await vi.advanceTimersByTimeAsync(ms);
        fixture.detectChanges();
        await vi.advanceTimersByTimeAsync(0);
    };

    beforeEach(async () => {
        vi.useFakeTimers();
        await TestBed.configureTestingModule({
            imports: [ToastHostComponent],
            providers: [provideNoopAnimations()]
        }).compileComponents();

        fixture = TestBed.createComponent(ToastHostComponent);
        service = fixture.componentInstance.toastService;
        fixture.detectChanges();
        toastRoot = fixture.nativeElement.nextElementSibling as HTMLElement;
    });

    afterEach(() => {
        vi.useRealTimers();
        // El toast se crea en el ViewContainerRef del componente raíz del fixture y no se elimina del DOM al
        // destruir el fixture, así que se limpia a mano para no contaminar otros tests.
        document.querySelectorAll('ddr-toast').forEach(element => element.remove());
    });

    it('should create the toast container next to the host with top-right orientation', () => {
        expect(toastRoot.tagName, 'El componente ddr-toast debe insertarse junto al host').toBe('DDR-TOAST');
        expect(container(), 'Debe crearse el contenedor de toasts').not.toBeNull();
        expect(container()!.classList, 'La orientación por defecto debe ser top-right').toContain('ddr-toast-container--top-right');
        expect(toastElements().length, 'No debe haber toasts al crear el servicio').toBe(0);
    });

    it('should expose the default timeOut and maxToasts', () => {
        expect(service.timeOut, 'El timeout por defecto debe ser 5000ms').toBe(5000);
        expect(service.maxToasts, 'El máximo de toasts por defecto debe ser 4').toBe(4);
    });

    it('should add a toast for each message type with its status class', () => {
        service.addInfoMessage('Info', 'Mensaje info');
        service.addWarningMessage('Warning', 'Mensaje warning');
        service.addErrorMessage('Error', 'Mensaje error');
        service.addSuccessMessage('Success', 'Mensaje success');

        const elements = toastElements();
        expect(elements.length, 'Deben pintarse 4 toasts').toBe(4);
        expect(titles(), 'Deben pintarse los títulos en orden').toEqual(['Info', 'Warning', 'Error', 'Success']);
        expect(elements[0].textContent, 'Debe pintarse el mensaje').toContain('Mensaje info');
        expect(elements[0].classList, 'addInfoMessage debe usar el estado info').toContain('ddr-toast-container__ddr-toast--info');
        expect(elements[1].classList, 'addWarningMessage debe usar el estado warning').toContain('ddr-toast-container__ddr-toast--warning');
        expect(elements[2].classList, 'addErrorMessage debe usar el estado danger').toContain('ddr-toast-container__ddr-toast--danger');
        expect(elements[3].classList, 'addSuccessMessage debe usar el estado success').toContain('ddr-toast-container__ddr-toast--success');
    });

    it('should remove the toast automatically after the default timeout', async () => {
        service.addInfoMessage('Info', 'Mensaje');

        await advance(4999);
        expect(toastElements().length, 'El toast debe seguir visible antes del timeout').toBe(1);

        await advance(1 + 195);
        expect(toastElements().length, 'El toast debe eliminarse tras el timeout y la animación').toBe(0);
    });

    it('should use the configured timeOut', async () => {
        service.timeOut = 1000;
        service.addInfoMessage('Info', 'Mensaje');

        await advance(999);
        expect(toastElements().length, 'El toast debe seguir visible antes del timeout configurado').toBe(1);

        await advance(1 + 195);
        expect(service.timeOut, 'El getter debe devolver el timeout configurado').toBe(1000);
        expect(toastElements().length, 'El toast debe eliminarse tras el timeout configurado').toBe(0);
    });

    it('should remove the toasts in order as their timeouts expire', async () => {
        service.addInfoMessage('Uno', 'Mensaje');
        await advance(1000);
        service.addInfoMessage('Dos', 'Mensaje');

        await advance(4000 + 195);
        expect(titles(), 'Debe eliminarse primero el toast más antiguo').toEqual(['Dos']);

        await advance(1000);
        expect(toastElements().length, 'Debe eliminarse después el segundo toast').toBe(0);
    });

    it('should not close again a toast already closed by the user', () => {
        service.addInfoMessage('Uno', 'Mensaje');
        (toastElements()[0].querySelector('.bi-x') as HTMLElement).click();
        vi.advanceTimersByTime(195);
        expect(toastElements().length, 'El toast debe eliminarse al pulsar la X').toBe(0);

        service.addInfoMessage('Dos', 'Mensaje');
        vi.advanceTimersByTime(4805);
        expect(titles(), 'El timeout del toast cerrado no debe cerrar el nuevo toast').toEqual(['Dos']);
    });

    it('should close the oldest toast when exceeding maxToasts', () => {
        ['Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco'].forEach(title => service.addInfoMessage(title, 'Mensaje'));
        expect(toastElements().length, 'El toast más antiguo se mantiene durante la animación de salida').toBe(5);

        vi.advanceTimersByTime(195);
        expect(titles(), 'Debe eliminarse el toast más antiguo al superar el máximo').toEqual(['Dos', 'Tres', 'Cuatro', 'Cinco']);
    });

    it('should respect a custom maxToasts', () => {
        service.maxToasts = 2;
        ['Uno', 'Dos', 'Tres'].forEach(title => service.addInfoMessage(title, 'Mensaje'));
        vi.advanceTimersByTime(195);

        expect(service.maxToasts, 'El getter debe devolver el máximo configurado').toBe(2);
        expect(titles(), 'Solo deben quedar los 2 toasts más recientes').toEqual(['Dos', 'Tres']);
    });

    it('should change the orientation of the container', () => {
        service.orientation = 'bottom-left';

        expect(container()!.classList, 'Debe aplicarse la nueva orientación').toContain('ddr-toast-container--bottom-left');
        expect(container()!.classList, 'Debe quitarse la orientación anterior').not.toContain('ddr-toast-container--top-right');
    });

    it('should close its own toast when its timeout expires', async () => {
        service.addInfoMessage('Largo', 'Mensaje');
        service.timeOut = 1000;
        service.addInfoMessage('Corto', 'Mensaje');

        await advance(1000 + 195);

        expect(titles(), 'Debe eliminarse el toast con timeout corto').toEqual(['Largo']);
    });

    it('should not close another toast when the timeout of a manually closed toast expires', async () => {
        service.addInfoMessage('Uno', 'Mensaje');
        await advance(1000);
        service.addInfoMessage('Dos', 'Mensaje');
        service.addInfoMessage('Tres', 'Mensaje');

        (toastElements()[0].querySelector('.bi-x') as HTMLElement).click();
        await advance(195);
        expect(titles(), 'Debe eliminarse el toast cerrado a mano').toEqual(['Dos', 'Tres']);

        // Vence el timeout de "Uno" (ya cerrado): no debe cerrar ningún otro toast
        await advance(5000 - 1000 - 195);
        expect(titles(), 'El timeout del toast cerrado no debe cerrar otro').toEqual(['Dos', 'Tres']);

        // Vencen los timeouts de "Dos" y "Tres"
        await advance(1000 + 195);
        expect(toastElements().length, 'Deben eliminarse los toasts restantes por su timeout').toBe(0);
    });

    it('should mix manual close and timeout closing the right toasts', async () => {
        service.addInfoMessage('Uno', 'Mensaje');
        await advance(1000);
        service.addInfoMessage('Dos', 'Mensaje');
        await advance(1000);
        service.addInfoMessage('Tres', 'Mensaje');

        // Se cierra a mano "Dos" justo antes de que venza el timeout de "Uno" (en t=5000)
        await advance(2900);
        (toastElements()[1].querySelector('.bi-x') as HTMLElement).click();
        await advance(100 + 195);

        expect(titles(), 'Deben eliminarse "Dos" (a mano) y "Uno" (timeout)').toEqual(['Tres']);

        // Vence el timeout de "Dos" (ya cerrado) en t=6000: "Tres" debe seguir
        await advance(1000);
        expect(titles(), '"Tres" debe seguir visible hasta su timeout').toEqual(['Tres']);

        await advance(1000);
        expect(toastElements().length, '"Tres" debe eliminarse por su timeout').toBe(0);
    });

    it('should close a different toast for each message exceeding maxToasts within the animation time', () => {
        service.maxToasts = 2;
        ['Uno', 'Dos', 'Tres', 'Cuatro'].forEach(title => service.addInfoMessage(title, 'Mensaje'));
        vi.advanceTimersByTime(195);

        expect(titles(), 'Solo deben quedar los 2 toasts más recientes').toEqual(['Tres', 'Cuatro']);
    });

    it('should close its own toast by timeout after older toasts were removed by maxToasts', async () => {
        service.maxToasts = 2;
        service.addInfoMessage('Uno', 'Mensaje');
        service.addInfoMessage('Dos', 'Mensaje');
        await advance(1000);
        service.addInfoMessage('Tres', 'Mensaje');
        await advance(195);
        expect(titles(), 'Debe eliminarse "Uno" al superar el máximo').toEqual(['Dos', 'Tres']);

        // Vence el timeout de "Uno" (ya eliminado) y el de "Dos" en t=5000 (+195ms de animación)
        await advance(4000);
        expect(titles(), 'Solo debe eliminarse "Dos" por su timeout').toEqual(['Tres']);

        await advance(1000);
        expect(toastElements().length, '"Tres" debe eliminarse por su timeout').toBe(0);
    });
});
