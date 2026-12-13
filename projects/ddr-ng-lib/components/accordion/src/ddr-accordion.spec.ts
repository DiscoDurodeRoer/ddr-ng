import { AnimationCallbackEvent, Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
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
      imports: [AccordionHostComponent],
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
      expect(accordion().openAccordion(), 'Debe cerrarse').toBe(false);
      expect(host.events, 'El host debe recibir false').toEqual([false]);
      expect(query('.projected-content'), 'No debe proyectar el contenido').toBeNull();
    });
  });

  describe('close', () => {
    it('should close an opened accordion and do nothing when it is closed', () => {
      fixture.detectChanges();

      accordion().close();
      fixture.detectChanges();
      expect(accordion().state(), 'Cerrado no debe cambiar de estado').toBe('close');
      expect(host.events, 'No debe emitirse nada').toEqual([]);

      clickTitle();
      expect(accordion().openAccordion(), 'Debe abrirse').toBe(true);

      accordion().close();
      fixture.detectChanges();
      expect(accordion().openAccordion(), 'Debe cerrarse con close()').toBe(false);
      expect(host.events, 'Debe emitirse true y luego false').toEqual([true, false]);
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

  describe('animation', () => {
    // jsdom no implementa la Web Animations API, así que Angular no ejecuta animate.enter/leave en los tests:
    // se simula element.animate y se llama a los callbacks como lo haría Angular tras el render.
    class FakeAnimation extends EventTarget {
      constructor(
        readonly keyframes: Keyframe[],
        readonly options: KeyframeAnimationOptions,
      ) {
        super();
      }
      finish() {
        this.dispatchEvent(new Event('finish'));
      }
      cancel() {
        this.dispatchEvent(new Event('cancel'));
      }
    }

    let animations: FakeAnimation[];

    const content = () => query('.ddr-accordion__content') as HTMLElement;
    const body = () => query('.ddr-accordion__body') as HTMLElement;
    const callbackEvent = (): AnimationCallbackEvent => ({ target: body(), animationComplete: vi.fn() });

    beforeEach(() => {
      animations = [];
      const proto = HTMLElement.prototype as unknown as Record<string, unknown>;
      proto['animate'] = vi.fn((keyframes: Keyframe[], options: KeyframeAnimationOptions) => {
        const animation = new FakeAnimation(keyframes, options);
        animations.push(animation);
        return animation;
      });
      proto['getAnimations'] = vi.fn(() => animations);
    });

    afterEach(() => {
      const proto = HTMLElement.prototype as unknown as Record<string, unknown>;
      delete proto['animate'];
      delete proto['getAnimations'];
    });

    it('should not animate the initial state', () => {
      host.open.set(true);
      fixture.detectChanges();
      const event = callbackEvent();

      accordion().onContentEnter(event);

      expect(animations.length, 'No debe animarse el primer render').toBe(0);
      expect(event.animationComplete, 'Debe completarse al momento').toHaveBeenCalled();
    });

    it('should animate the height when opening', () => {
      fixture.detectChanges();
      vi.advanceTimersByTime(0);
      clickTitle();
      const event = callbackEvent();

      accordion().onContentEnter(event);

      expect(animations.length, 'Debe lanzarse una animación al abrir').toBe(1);
      expect(animations[0].keyframes[0], 'Debe partir de altura 0').toEqual(expect.objectContaining({ height: '0px' }));
      expect(content().style.overflow, 'El overflow debe ser hidden durante la animación').toBe('hidden');
      expect(event.animationComplete, 'No debe completarse antes de terminar').not.toHaveBeenCalled();

      animations[0].finish();

      expect(content().style.overflow, 'El overflow debe restaurarse tras la animación').toBe('');
      expect(event.animationComplete, 'Debe completarse al terminar la animación').toHaveBeenCalled();
    });

    it('should keep the opened classes until the closing animation finishes', () => {
      host.open.set(true);
      fixture.detectChanges();
      accordion().onContentEnter(callbackEvent());
      vi.advanceTimersByTime(0);

      clickTitle();

      expect(host.events, 'Debe emitir false al momento').toEqual([false]);
      expect(query('.ddr-accordion__title--icon.bi-chevron-down'), 'El icono debe cambiar al momento').not.toBeNull();
      expect(content().classList, 'El contenedor debe seguir abierto durante la animación').toContain(
        'ddr-accordion__content--is-opened',
      );

      const event = callbackEvent();
      accordion().onContentLeave(event);

      expect(animations.length, 'Debe lanzarse una animación al cerrar').toBe(1);
      expect(animations[0].keyframes[1], 'Debe terminar en altura 0').toEqual(expect.objectContaining({ height: '0px' }));
      expect(animations[0].options.fill, 'Debe mantenerse plegado hasta pintar las clases de cerrado').toBe('forwards');

      animations[0].finish();
      fixture.detectChanges();

      expect(event.animationComplete, 'Debe avisar a Angular para retirar el contenido').toHaveBeenCalled();
      expect(content().classList, 'El contenedor debe pasar a cerrado').toContain('ddr-accordion__content--is-closed');
      expect(query('.ddr-accordion__title--is-closed'), 'El título debe pasar a cerrado').not.toBeNull();
    });

    it('should finish the previous animation when clicking during an animation', () => {
      fixture.detectChanges();
      vi.advanceTimersByTime(0);
      clickTitle();
      const enter = callbackEvent();
      accordion().onContentEnter(enter);

      clickTitle();
      const leave = callbackEvent();
      accordion().onContentLeave(leave);

      expect(enter.animationComplete, 'La animación de entrada debe darse por terminada').toHaveBeenCalled();
      expect(animations.length, 'Debe lanzarse la animación de salida').toBe(2);
    });

    it('should not animate when the user prefers reduced motion', () => {
      const original = globalThis.matchMedia;
      globalThis.matchMedia = vi.fn(() => ({ matches: true }) as MediaQueryList);
      try {
        host.open.set(true);
        fixture.detectChanges();
        accordion().onContentEnter(callbackEvent());
        vi.advanceTimersByTime(0);

        clickTitle();
        const event = callbackEvent();
        accordion().onContentLeave(event);
        fixture.detectChanges();

        expect(animations.length, 'No debe animarse con prefers-reduced-motion').toBe(0);
        expect(event.animationComplete, 'Debe completarse al momento').toHaveBeenCalled();
        expect(content().classList, 'El contenedor debe pasar a cerrado').toContain('ddr-accordion__content--is-closed');
      } finally {
        globalThis.matchMedia = original;
      }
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
    });

    it('should close and emit false immediately when clicking an opened accordion', () => {
      host.open.set(true);
      fixture.detectChanges();
      vi.spyOn(accordion().clickOpen, 'emit');

      clickTitle();

      expect(accordion().state(), 'El estado debe pasar a close').toBe('close');
      expect(accordion().clickOpen.emit, 'El evento clickOpen debe lanzarse con false').toHaveBeenCalledWith(false);
      expect(host.events, 'El host debe recibir false').toEqual([false]);
      expect(accordion().openAccordion(), 'Debe quedar cerrado').toBe(false);
      expect(query('.projected-content'), 'No debe proyectar el contenido').toBeNull();
      expect(query('.ddr-accordion__title--icon.bi-chevron-down'), 'Debe mostrar el icono chevron-down').not.toBeNull();
    });

    it('should toggle open and close on consecutive clicks', () => {
      fixture.detectChanges();

      clickTitle();
      clickTitle();
      clickTitle();

      expect(host.events, 'Debe emitir abrir, cerrar y abrir').toEqual([true, false, true]);
      expect(accordion().openAccordion(), 'Debe quedar abierto').toBe(true);
    });
  });
});
