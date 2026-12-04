import { Component, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { expect, describe, it, vi, beforeEach, afterEach } from 'vitest';
import { DdrOrientationDetail, DdrPositionDetail } from 'ddr-ng/types';
import { DdrDetailComponent } from './ddr-detail.component';
import { DdrDetailService } from './services/ddr-detail.service';

@Component({
    imports: [DdrDetailComponent],
    template: `
        <ddr-detail [id]="id()" [orientation]="orientation()" [position]="position()" (close)="onClose($event)">
            <span detail-title class="host-title">Título del detalle</span>
            <p detail-content class="host-content">Contenido del detalle</p>
        </ddr-detail>
    `
})
class DetailHostComponent {
    readonly id = signal<string>('detail-1');
    readonly orientation = signal<DdrOrientationDetail>('right');
    readonly position = signal<DdrPositionDetail>('right');
    readonly detail = viewChild.required(DdrDetailComponent);
    closedWith: boolean | undefined;

    onClose(value: boolean) {
        this.closedWith = value;
    }
}

describe('DdrDetailComponent', () => {
    let fixture: ComponentFixture<DetailHostComponent>;
    let host: DetailHostComponent;
    let service: DdrDetailService;

    const query = (selector: string) => fixture.debugElement.query(By.css(selector));

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DetailHostComponent],
            providers: [provideNoopAnimations()]
        }).compileComponents();

        fixture = TestBed.createComponent(DetailHostComponent);
        host = fixture.componentInstance;
        service = TestBed.inject(DdrDetailService);
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('should create hidden by default', () => {
        fixture.detectChanges();

        expect(host.detail(), 'El componente debe crearse').toBeTruthy();
        expect(host.detail().show(), 'Por defecto el detalle debe estar oculto').toBe(false);
        expect(query('.ddr-detail'), 'No debe pintarse el panel si está oculto').toBeNull();
        expect(query('.ddr-overlay'), 'No debe pintarse el overlay si está oculto').toBeNull();
    });

    it('should use right as default orientation and position', () => {
        const fixtureDetail = TestBed.createComponent(DdrDetailComponent);
        fixtureDetail.componentRef.setInput('id', 'standalone');
        fixtureDetail.detectChanges();

        expect(fixtureDetail.componentInstance.orientation(), 'La orientación por defecto debe ser right').toBe('right');
        expect(fixtureDetail.componentInstance.position(), 'La posición por defecto debe ser right').toBe('right');
    });

    it('should open through the service and project title and content', () => {
        fixture.detectChanges();

        service.open('detail-1');
        fixture.detectChanges();

        expect(host.detail().show(), 'El detalle debe mostrarse al abrirlo desde el servicio').toBe(true);
        expect(query('.ddr-detail'), 'Debe pintarse el panel').not.toBeNull();
        expect(query('.ddr-overlay'), 'Debe pintarse el overlay').not.toBeNull();
        expect(query('.ddr-detail__content--title .host-title').nativeElement.textContent, 'Debe proyectarse el título')
            .toContain('Título del detalle');
        expect(query('.host-content').nativeElement.textContent, 'Debe proyectarse el contenido')
            .toContain('Contenido del detalle');
    });

    it('should close through the service', () => {
        fixture.detectChanges();
        service.open('detail-1');
        fixture.detectChanges();

        service.close('detail-1');
        fixture.detectChanges();

        expect(host.detail().show(), 'El detalle debe ocultarse al cerrarlo desde el servicio').toBe(false);
        expect(query('.ddr-detail'), 'No debe pintarse el panel tras cerrar').toBeNull();
    });

    it('should not open other details when the id does not match', () => {
        fixture.detectChanges();

        service.open('otro-id');
        fixture.detectChanges();

        expect(host.detail().show(), 'El detalle no debe abrirse con un id distinto').toBe(false);
    });

    it('should close and emit close after 600ms when clicking the close icon', () => {
        vi.useFakeTimers();
        fixture.detectChanges();
        service.open('detail-1');
        fixture.detectChanges();
        vi.spyOn(host.detail().close, 'emit');

        query('.ddr-detail__content--close i').triggerEventHandler('click');
        fixture.detectChanges();

        expect(host.detail().show(), 'El detalle debe ocultarse al pulsar la X').toBe(false);
        expect(host.detail().close.emit, 'El evento close no debe lanzarse antes de la animación').not.toHaveBeenCalled();

        vi.advanceTimersByTime(599);
        expect(host.detail().close.emit, 'El evento close no debe lanzarse antes de 600ms').not.toHaveBeenCalled();

        vi.advanceTimersByTime(1);
        expect(host.detail().close.emit, 'El evento close debe lanzarse a los 600ms').toHaveBeenCalledWith(true);
        expect(host.closedWith, 'El host debe recibir el evento close con true').toBe(true);
    });

    it('should close and emit close when clicking the overlay', () => {
        vi.useFakeTimers();
        fixture.detectChanges();
        service.open('detail-1');
        fixture.detectChanges();

        query('.ddr-overlay').triggerEventHandler('click');
        fixture.detectChanges();
        vi.advanceTimersByTime(600);

        expect(host.detail().show(), 'El detalle debe ocultarse al pulsar el overlay').toBe(false);
        expect(query('.ddr-overlay'), 'El overlay debe desaparecer').toBeNull();
        expect(host.closedWith, 'El evento close debe lanzarse al pulsar el overlay').toBe(true);
    });

    it('should apply the right modifier for each orientation and position', () => {
        const cases: { orientation: DdrOrientationDetail; position: DdrPositionDetail; modifier: string }[] = [
            { orientation: 'right', position: 'right', modifier: 'ddr-detail--right' },
            { orientation: 'right', position: 'left', modifier: 'ddr-detail--left' },
            { orientation: 'left', position: 'right', modifier: 'ddr-detail--right' },
            { orientation: 'left', position: 'left', modifier: 'ddr-detail--left' },
            { orientation: 'top', position: 'right', modifier: 'ddr-detail--right' },
            { orientation: 'top', position: 'left', modifier: 'ddr-detail--left' },
            { orientation: 'bottom', position: 'right', modifier: 'ddr-detail--right' },
            { orientation: 'bottom', position: 'left', modifier: 'ddr-detail--left' }
        ];
        fixture.detectChanges();
        service.open('detail-1');

        for (const { orientation, position, modifier } of cases) {
            host.orientation.set(orientation);
            host.position.set(position);
            fixture.detectChanges();

            const panels = fixture.debugElement.queryAll(By.css('.ddr-detail'));
            expect(panels.length, `Debe pintarse un único panel (${orientation}/${position})`).toBe(1);
            expect(panels[0].nativeElement.classList, `Debe tener la clase ${modifier} (${orientation}/${position})`)
                .toContain(modifier);
            expect(panels[0].nativeElement.classList, `Debe mantener la clase base ddr-detail (${orientation}/${position})`)
                .toContain('ddr-detail');
        }
    });
});
