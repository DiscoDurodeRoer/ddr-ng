import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrDetailComponent } from '../ddr-detail.component';
import { DdrDetailService } from './ddr-detail.service';

describe('DdrDetailService', () => {
    let service: DdrDetailService;

    const createDetail = (id: string): ComponentFixture<DdrDetailComponent> => {
        const fixture = TestBed.createComponent(DdrDetailComponent);
        fixture.componentRef.setInput('id', id);
        fixture.detectChanges();
        return fixture;
    };

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DdrDetailComponent],
            providers: [provideNoopAnimations()]
        }).compileComponents();

        service = TestBed.inject(DdrDetailService);
    });

    it('should register details on init and open/close them by id', () => {
        const first = createDetail('a');
        const second = createDetail('b');

        service.open('b');
        expect(first.componentInstance.show(), 'El detalle a no debe abrirse').toBe(false);
        expect(second.componentInstance.show(), 'El detalle b debe abrirse').toBe(true);

        service.close('b');
        expect(second.componentInstance.show(), 'El detalle b debe cerrarse').toBe(false);
    });

    it('should warn and keep the first detail when the id is duplicated', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        const first = createDetail('dup');
        const second = createDetail('dup');

        service.open('dup');

        expect(warn, 'Debe avisar de que el id ya está registrado').toHaveBeenCalledWith('Detail with ID dup is already registered');
        expect(first.componentInstance.show(), 'Debe abrirse el primer detalle registrado').toBe(true);
        expect(second.componentInstance.show(), 'El duplicado no debe registrarse').toBe(false);
        warn.mockRestore();
    });

    it('should not open a detail after removing it', () => {
        const fixture = createDetail('removable');

        service.remove('removable');
        service.open('removable');

        expect(fixture.componentInstance.show(), 'Un detalle eliminado no debe abrirse').toBe(false);
    });

    it('should ignore open/close/remove with unknown ids', () => {
        const fixture = createDetail('known');

        expect(() => {
            service.open('unknown');
            service.close('unknown');
            service.remove('unknown');
        }, 'No debe lanzar error con ids desconocidos').not.toThrow();
        expect(fixture.componentInstance.show(), 'El detalle conocido no debe verse afectado').toBe(false);
    });

    it('should unregister the detail when it is destroyed', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        const first = createDetail('menu');
        first.destroy();

        const second = createDetail('menu');
        service.open('menu');

        expect(warn, 'No debe avisar de id duplicado tras destruir el anterior').not.toHaveBeenCalled();
        expect(second.componentInstance.show(), 'Debe abrirse el nuevo detalle').toBe(true);
        warn.mockRestore();
    });
});
