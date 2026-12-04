import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrModalComponent } from '../ddr-modal.component';
import { DdrModalService } from './ddr-modal.service';

describe('DdrModalService', () => {
    let service: DdrModalService;

    const createModal = (id: string): ComponentFixture<DdrModalComponent> => {
        const fixture = TestBed.createComponent(DdrModalComponent);
        fixture.componentRef.setInput('id', id);
        fixture.detectChanges();
        return fixture;
    };

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DdrModalComponent]
        }).compileComponents();

        service = TestBed.inject(DdrModalService);
    });

    it('should register modals on init and open/close them by id', () => {
        const first = createModal('a');
        const second = createModal('b');

        service.open('b');
        expect(first.componentInstance.show(), 'El modal a no debe abrirse').toBe(false);
        expect(second.componentInstance.show(), 'El modal b debe abrirse').toBe(true);

        service.close('b');
        expect(second.componentInstance.show(), 'El modal b debe cerrarse').toBe(false);
    });

    it('should emit close on the modal when closing through the service', () => {
        const fixture = createModal('a');
        vi.spyOn(fixture.componentInstance.close, 'emit');
        service.open('a');

        service.close('a');

        expect(fixture.componentInstance.close.emit, 'El evento close del modal debe lanzarse').toHaveBeenCalledTimes(1);
    });

    it('should warn and keep the first modal when the id is duplicated', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        const first = createModal('dup');
        const second = createModal('dup');

        service.open('dup');

        expect(warn, 'Debe avisar de que el id ya está registrado').toHaveBeenCalledWith('Modal with ID dup is already registered');
        expect(first.componentInstance.show(), 'Debe abrirse el primer modal registrado').toBe(true);
        expect(second.componentInstance.show(), 'El duplicado no debe registrarse').toBe(false);
        warn.mockRestore();
    });

    it('should not open a modal after removing it', () => {
        const fixture = createModal('removable');

        service.remove('removable');
        service.open('removable');

        expect(fixture.componentInstance.show(), 'Un modal eliminado no debe abrirse').toBe(false);
    });

    it('should unregister the modal when it is destroyed', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        const first = createModal('search');
        first.destroy();

        const second = createModal('search');
        service.open('search');

        expect(warn, 'No debe avisar de id duplicado tras destruir el anterior').not.toHaveBeenCalled();
        expect(second.componentInstance.show(), 'Debe abrirse el nuevo modal').toBe(true);
        warn.mockRestore();
    });

    it('should ignore open/close/remove with unknown ids', () => {
        const fixture = createModal('known');
        vi.spyOn(fixture.componentInstance.close, 'emit');

        expect(() => {
            service.open('unknown');
            service.close('unknown');
            service.remove('unknown');
        }, 'No debe lanzar error con ids desconocidos').not.toThrow();
        expect(fixture.componentInstance.show(), 'El modal conocido no debe verse afectado').toBe(false);
        expect(fixture.componentInstance.close.emit, 'No debe emitirse close en otros modales').not.toHaveBeenCalled();
    });
});
