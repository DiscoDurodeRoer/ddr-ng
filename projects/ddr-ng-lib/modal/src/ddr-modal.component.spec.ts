import { Component, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrButtonComponent } from 'ddr-ng/components/button';
import { DdrSize } from 'ddr-ng/types';
import { DdrModalComponent } from './ddr-modal.component';
import { DdrModalService } from './services/ddr-modal.service';

@Component({
    imports: [DdrModalComponent],
    template: `
        <ddr-modal
            [id]="id()"
            [type]="type()"
            [size]="size()"
            [sizeButton]="sizeButton()"
            [labelConfirm]="labelConfirm()"
            [labelClose]="labelClose()"
            [clickOutsideEnabled]="clickOutsideEnabled()">
            <span modal-title class="host-title">Título del modal</span>
            <p modal-content class="host-content">Contenido del modal</p>
        </ddr-modal>
        <button class="host-outside">Fuera</button>
    `
})
class ModalHostComponent {
    readonly id = signal<string>('modal-1');
    readonly type = signal<string | undefined>(undefined);
    readonly size = signal<DdrSize>('medium');
    readonly sizeButton = signal<DdrSize>('small');
    readonly labelConfirm = signal<string | undefined>('Aceptar');
    readonly labelClose = signal<string | undefined>('Cancelar');
    readonly clickOutsideEnabled = signal<boolean>(true);
    readonly modal = viewChild.required(DdrModalComponent);
}

describe('DdrModalComponent', () => {
    let fixture: ComponentFixture<ModalHostComponent>;
    let host: ModalHostComponent;
    let service: DdrModalService;

    const query = (selector: string) => fixture.debugElement.query(By.css(selector));
    const buttons = () => fixture.debugElement.queryAll(By.directive(DdrButtonComponent));

    const openModal = () => {
        fixture.detectChanges();
        service.open('modal-1');
        fixture.detectChanges();
    };

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ModalHostComponent]
        }).compileComponents();

        fixture = TestBed.createComponent(ModalHostComponent);
        host = fixture.componentInstance;
        service = TestBed.inject(DdrModalService);
    });

    it('should create hidden by default', () => {
        fixture.detectChanges();

        expect(host.modal(), 'El componente debe crearse').toBeTruthy();
        expect(host.modal().show(), 'Por defecto el modal debe estar oculto').toBe(false);
        expect(query('.ddr-modal'), 'No debe pintarse el modal si está oculto').toBeNull();
    });

    it('should have medium size and small button size by default', () => {
        const fixtureModal = TestBed.createComponent(DdrModalComponent);
        fixtureModal.componentRef.setInput('id', 'standalone');
        fixtureModal.detectChanges();

        expect(fixtureModal.componentInstance.size(), 'El tamaño por defecto debe ser medium').toBe('medium');
        expect(fixtureModal.componentInstance.sizeButton(), 'El tamaño de botón por defecto debe ser small').toBe('small');
        expect(fixtureModal.componentInstance.clickOutsideEnabled(), 'clickOutsideEnabled debe ser true por defecto').toBe(true);
    });

    it('should open through the service and project title and content', () => {
        openModal();

        expect(host.modal().show(), 'El modal debe mostrarse al abrirlo desde el servicio').toBe(true);
        expect(query('.ddr-modal'), 'Debe pintarse el modal').not.toBeNull();
        expect(query('.ddr-modal__content--title .host-title').nativeElement.textContent, 'Debe proyectarse el título')
            .toContain('Título del modal');
        expect(query('.card-body .host-content').nativeElement.textContent, 'Debe proyectarse el contenido')
            .toContain('Contenido del modal');
    });

    it('should close through the service and emit close', () => {
        openModal();
        vi.spyOn(host.modal().close, 'emit');

        service.close('modal-1');
        fixture.detectChanges();

        expect(host.modal().show(), 'El modal debe ocultarse').toBe(false);
        expect(query('.ddr-modal'), 'No debe pintarse el modal tras cerrar').toBeNull();
        expect(host.modal().close.emit, 'El evento close debe lanzarse').toHaveBeenCalled();
    });

    it('should apply the size modifier class', () => {
        const sizes: DdrSize[] = ['small', 'medium', 'large'];
        openModal();

        for (const size of sizes) {
            host.size.set(size);
            fixture.detectChanges();

            const content = query('.ddr-modal__content').nativeElement as HTMLElement;
            expect(content.classList, `Debe tener la clase ddr-modal__content--${size}`).toContain(`ddr-modal__content--${size}`);
            sizes.filter(other => other !== size).forEach(other => {
                expect(content.classList, `No debe tener la clase ddr-modal__content--${other}`).not.toContain(`ddr-modal__content--${other}`);
            });
        }
    });

    it('should close and emit close when clicking the close icon', () => {
        openModal();
        vi.spyOn(host.modal().close, 'emit');
        vi.spyOn(host.modal().accept, 'emit');

        query('.ddr-modal__content--close i').triggerEventHandler('click');
        fixture.detectChanges();

        expect(host.modal().show(), 'El modal debe ocultarse al pulsar la X').toBe(false);
        expect(host.modal().close.emit, 'El evento close debe lanzarse').toHaveBeenCalled();
        expect(host.modal().accept.emit, 'El evento accept no debe lanzarse').not.toHaveBeenCalled();
    });

    it('should render the buttons container without buttons when type is undefined', () => {
        openModal();

        expect(query('.ddr-modal__content--card-buttons'), 'Debe pintarse el contenedor de botones').not.toBeNull();
        expect(buttons().length, 'No debe pintarse ningún botón').toBe(0);
    });

    it('should not render the buttons container with type no-buttons', () => {
        host.type.set('no-buttons');
        openModal();

        expect(query('.ddr-modal__content--card-buttons'), 'No debe pintarse el contenedor de botones').toBeNull();
    });

    it('should render only the confirm button with type info', () => {
        host.type.set('info');
        openModal();

        const rendered = buttons();
        expect(rendered.length, 'Debe pintarse un único botón').toBe(1);
        const button = rendered[0].componentInstance as DdrButtonComponent;
        expect(button.text(), 'El botón debe mostrar labelConfirm').toBe('Aceptar');
        expect(button.mode(), 'El botón de confirmar debe ser danger').toBe('danger');
        expect(button.icon(), 'El botón de confirmar debe tener icono check').toBe('bi bi-check');
    });

    it('should render confirm and close buttons with type confirm', () => {
        host.type.set('confirm');
        openModal();

        const rendered = buttons().map(button => button.componentInstance as DdrButtonComponent);
        expect(rendered.length, 'Deben pintarse dos botones').toBe(2);
        expect(rendered[0].text(), 'El primer botón debe mostrar labelConfirm').toBe('Aceptar');
        expect(rendered[1].text(), 'El segundo botón debe mostrar labelClose').toBe('Cancelar');
        expect(rendered[1].mode(), 'El botón de cerrar debe ser default').toBe('default');
        expect(rendered[1].icon(), 'El botón de cerrar debe tener icono x').toBe('bi bi-x');
    });

    it('should pass sizeButton to the buttons', () => {
        host.type.set('confirm');
        host.sizeButton.set('large');
        openModal();

        buttons().forEach(button => {
            expect((button.componentInstance as DdrButtonComponent).size(), 'Los botones deben usar sizeButton').toBe('large');
        });
    });

    it('should emit accept and close when clicking the confirm button', () => {
        host.type.set('confirm');
        openModal();
        vi.spyOn(host.modal().accept, 'emit');
        vi.spyOn(host.modal().close, 'emit');

        buttons()[0].triggerEventHandler('click');
        fixture.detectChanges();

        expect(host.modal().accept.emit, 'El evento accept debe lanzarse').toHaveBeenCalled();
        expect(host.modal().close.emit, 'El evento close debe lanzarse al confirmar').toHaveBeenCalled();
        expect(host.modal().show(), 'El modal debe cerrarse al confirmar').toBe(false);
        expect(query('.ddr-modal'), 'No debe pintarse el modal tras confirmar').toBeNull();
    });

    it('should emit only close when clicking the close button', () => {
        host.type.set('confirm');
        openModal();
        vi.spyOn(host.modal().accept, 'emit');
        vi.spyOn(host.modal().close, 'emit');

        buttons()[1].triggerEventHandler('click');
        fixture.detectChanges();

        expect(host.modal().accept.emit, 'El evento accept no debe lanzarse').not.toHaveBeenCalled();
        expect(host.modal().close.emit, 'El evento close debe lanzarse').toHaveBeenCalled();
        expect(host.modal().show(), 'El modal debe cerrarse').toBe(false);
    });

    it('should close and emit clickOutside when clicking outside the card', () => {
        openModal();
        vi.spyOn(host.modal().clickOutside, 'emit');
        vi.spyOn(host.modal().close, 'emit');

        (query('.host-outside').nativeElement as HTMLElement).click();
        fixture.detectChanges();

        expect(host.modal().clickOutside.emit, 'El evento clickOutside debe lanzarse').toHaveBeenCalledTimes(1);
        expect(host.modal().close.emit, 'El evento close debe lanzarse').toHaveBeenCalled();
        expect(host.modal().show(), 'El modal debe cerrarse al pulsar fuera').toBe(false);
    });

    it('should not close when clicking inside the card', () => {
        openModal();
        vi.spyOn(host.modal().clickOutside, 'emit');

        (query('.host-content').nativeElement as HTMLElement).click();
        fixture.detectChanges();

        expect(host.modal().clickOutside.emit, 'El evento clickOutside no debe lanzarse').not.toHaveBeenCalled();
        expect(host.modal().show(), 'El modal debe seguir abierto').toBe(true);
    });

    it('should not close when clicking outside with clickOutsideEnabled false', () => {
        host.clickOutsideEnabled.set(false);
        openModal();
        vi.spyOn(host.modal().clickOutside, 'emit');

        (query('.host-outside').nativeElement as HTMLElement).click();
        fixture.detectChanges();

        expect(host.modal().clickOutside.emit, 'El evento clickOutside no debe lanzarse').not.toHaveBeenCalled();
        expect(host.modal().show(), 'El modal debe seguir abierto').toBe(true);
    });
});
