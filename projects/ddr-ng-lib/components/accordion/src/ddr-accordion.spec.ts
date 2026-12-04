import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { expect, describe, it, vi, beforeEach, afterEach } from 'vitest';
import { DdrAccordionComponent } from './ddr-accordion.component';

@Component({
  imports: [DdrAccordionComponent],
  template: `
    <ddr-accordion
      [titleAccordion]="title()"
      [open]="open()"
      [shadow]="shadow()"
      [border]="border()"
      [slim]="slim()"
      (clickOpen)="onClickOpen($event)">
      <div content-accordion class="projected-content">Contenido proyectado</div>
      <div class="not-projected-content">Sin selector</div>
    </ddr-accordion>
  `,
})
class AccordionHostComponent {
  readonly title = signal<string>('Título del acordeón');
  readonly open = signal<boolean>(false);
  readonly shadow = signal<boolean>(true);
  readonly border = signal<boolean>(true);
  readonly slim = signal<boolean>(false);
  readonly events: boolean[] = [];

  onClickOpen(value: boolean) {
    this.events.push(value);
  }
}

describe('DdrAccordionComponent', () => {
  let fixture: ComponentFixture<AccordionHostComponent>;
  let host: AccordionHostComponent;

  const accordion = (): DdrAccordionComponent =>
    fixture.debugElement.query(By.directive(DdrAccordionComponent)).componentInstance;
  const query = (selector: string): HTMLElement | null =>
    fixture.nativeElement.querySelector(selector);
  const clickTitle = () => {
    fixture.debugElement.query(By.css('.ddr-accordion__title')).triggerEventHandler('click');
    fixture.detectChanges();
  };

  beforeEach(async () => {
    vi.useFakeTimers();
    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, AccordionHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AccordionHostComponent);
    host = fixture.componentInstance;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('render', () => {
    it('should create and render the title', () => {
      fixture.detectChanges();

      expect(accordion()).toBeTruthy();
      expect(query('.ddr-accordion__title--text')?.textContent?.trim(), 'Debe pintar el título').toBe(
        'Título del acordeón',
      );
    });

    it('should be closed by default and not project the content', () => {
      fixture.detectChanges();

      expect(accordion().openAccordion(), 'Debe estar cerrado por defecto').toBe(false);
      expect(accordion().state(), 'El estado de la animación debe ser close').toBe('close');
      expect(query('.ddr-accordion__title--is-closed'), 'El título debe tener la clase cerrado').not.toBeNull();
      expect(query('.ddr-accordion__content--is-closed'), 'El contenido debe tener la clase cerrado').not.toBeNull();
      expect(query('.ddr-accordion__title--icon.bi-chevron-down'), 'Debe mostrar el icono chevron-down').not.toBeNull();
      expect(query('.projected-content'), 'El contenido no debe proyectarse estando cerrado').toBeNull();
    });

    it('should enable the animation after the first tick', () => {
      fixture.detectChanges();
      expect(accordion().animate(), 'La animación no debe estar activa al iniciar').toBe(false);

      vi.advanceTimersByTime(0);

      expect(accordion().animate(), 'La animación debe activarse tras el primer tick').toBe(true);
    });
  });

  describe('inputs', () => {
    it('should update the title', () => {
      fixture.detectChanges();
      host.title.set('Otro título');
      fixture.detectChanges();

      expect(query('.ddr-accordion__title--text')?.textContent?.trim(), 'Debe actualizar el título').toBe(
        'Otro título',
      );
    });

    it('should apply the shadow class by default and remove it when shadow is false', () => {
      fixture.detectChanges();
      expect(query('.ddr-accordion--shadow'), 'Debe tener sombra por defecto').not.toBeNull();

      host.shadow.set(false);
      fixture.detectChanges();
      expect(query('.ddr-accordion--shadow'), 'No debe tener sombra').toBeNull();
    });

    it('should apply the border class by default and remove it when border is false', () => {
      fixture.detectChanges();
      expect(query('.ddr-accordion__title.border'), 'El título debe tener borde').not.toBeNull();
      expect(query('.ddr-accordion__content.border'), 'El contenido debe tener borde').not.toBeNull();

      host.border.set(false);
      fixture.detectChanges();
      expect(query('.ddr-accordion__title.border'), 'El título no debe tener borde').toBeNull();
      expect(query('.ddr-accordion__content.border'), 'El contenido no debe tener borde').toBeNull();
    });

    it('should apply the slim classes when slim is true', () => {
      fixture.detectChanges();
      expect(query('.ddr-accordion__title--slim'), 'No debe ser slim por defecto').toBeNull();

      host.slim.set(true);
      fixture.detectChanges();
      expect(query('.ddr-accordion__title--slim'), 'El título debe tener la clase slim').not.toBeNull();
      expect(query('.ddr-accordion__content--slim'), 'El contenido debe tener la clase slim').not.toBeNull();
    });

    it('should start opened when open is true', () => {
      host.open.set(true);
      fixture.detectChanges();

      expect(accordion().openAccordion(), 'Debe estar abierto').toBe(true);
      expect(accordion().state(), 'El estado de la animación debe ser open').toBe('open');
      expect(query('.ddr-accordion__title--is-opened'), 'El título debe tener la clase abierto').not.toBeNull();
      expect(query('.ddr-accordion__content--is-opened'), 'El contenido debe tener la clase abierto').not.toBeNull();
      expect(query('.ddr-accordion__title--icon.bi-chevron-up'), 'Debe mostrar el icono chevron-up').not.toBeNull();
      expect(query('.ddr-accordion__content')?.style.overflow, 'El overflow debe ser inherit').toBe('inherit');
    });

    it('should open and close when the open input changes from outside', () => {
      fixture.detectChanges();

      host.open.set(true);
      fixture.detectChanges();
      expect(accordion().openAccordion(), 'Debe abrirse al cambiar el input open').toBe(true);
      expect(query('.projected-content'), 'Debe proyectar el contenido').not.toBeNull();

      host.open.set(false);
      fixture.detectChanges();
      expect(accordion().openAccordion(), 'Debe cerrarse al cambiar el input open').toBe(false);
      expect(query('.projected-content'), 'No debe proyectar el contenido').toBeNull();
    });

    it('should keep the animation state in sync when open changes from outside', () => {
      fixture.detectChanges();

      host.open.set(true);
      fixture.detectChanges();

      expect(accordion().state(), 'El estado de la animación debe ser open').toBe('open');

      host.open.set(false);
      fixture.detectChanges();

      expect(accordion().state(), 'El estado de la animación debe volver a close').toBe('close');
      expect(accordion().openAccordion(), 'Debe cerrarse').toBe(false);
    });

    it('should close with a click after being opened from outside', () => {
      fixture.detectChanges();
      host.open.set(true);
      fixture.detectChanges();

      clickTitle();

      expect(accordion().state(), 'El estado de la animación debe pasar a close').toBe('close');
      vi.advanceTimersByTime(400);
      fixture.detectChanges();
      expect(accordion().openAccordion(), 'Debe cerrarse tras la animación').toBe(false);
      expect(host.events, 'El host debe recibir false').toEqual([false]);
      expect(query('.projected-content'), 'No debe proyectar el contenido').toBeNull();
    });
  });

  describe('content projection', () => {
    it('should project only the content marked with content-accordion', () => {
      host.open.set(true);
      fixture.detectChanges();

      expect(
        query('.ddr-accordion__content .projected-content')?.textContent?.trim(),
        'Debe proyectar el contenido con content-accordion',
      ).toBe('Contenido proyectado');
      expect(query('.not-projected-content'), 'No debe proyectar contenido sin el selector').toBeNull();
    });
  });

  describe('outputs', () => {
    it('should open immediately and emit true when clicking a closed accordion', () => {
      fixture.detectChanges();
      vi.spyOn(accordion().clickOpen, 'emit');

      clickTitle();

      expect(accordion().clickOpen.emit, 'El evento clickOpen debe lanzarse con true').toHaveBeenCalledWith(true);
      expect(host.events, 'El host debe recibir true').toEqual([true]);
      expect(accordion().state(), 'El estado debe pasar a open').toBe('open');
      expect(query('.projected-content'), 'Debe proyectar el contenido').not.toBeNull();
      expect(query('.ddr-accordion__content')?.style.overflow, 'El overflow debe ser hidden durante la animación').toBe(
        'hidden',
      );

      vi.advanceTimersByTime(400);
      expect(query('.ddr-accordion__content')?.style.overflow, 'El overflow debe ser inherit tras la animación').toBe(
        'inherit',
      );
    });

    it('should close after the animation and emit false when clicking an opened accordion', () => {
      host.open.set(true);
      fixture.detectChanges();
      vi.spyOn(accordion().clickOpen, 'emit');

      clickTitle();

      expect(accordion().state(), 'El estado debe pasar a close').toBe('close');
      expect(accordion().clickOpen.emit, 'No debe emitir antes de terminar la animación').not.toHaveBeenCalled();
      expect(query('.projected-content'), 'El contenido debe seguir visible durante la animación').not.toBeNull();

      vi.advanceTimersByTime(400);
      fixture.detectChanges();

      expect(accordion().clickOpen.emit, 'El evento clickOpen debe lanzarse con false').toHaveBeenCalledWith(false);
      expect(host.events, 'El host debe recibir false').toEqual([false]);
      expect(accordion().openAccordion(), 'Debe quedar cerrado').toBe(false);
      expect(query('.projected-content'), 'No debe proyectar el contenido').toBeNull();
      expect(query('.ddr-accordion__title--icon.bi-chevron-down'), 'Debe mostrar el icono chevron-down').not.toBeNull();
    });

    it('should toggle open and close on consecutive clicks', () => {
      fixture.detectChanges();

      clickTitle();
      vi.advanceTimersByTime(400);
      clickTitle();
      vi.advanceTimersByTime(400);
      fixture.detectChanges();
      clickTitle();

      expect(host.events, 'Debe emitir abrir, cerrar y abrir').toEqual([true, false, true]);
      expect(accordion().openAccordion(), 'Debe quedar abierto').toBe(true);
    });
  });
});
