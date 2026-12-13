import {
  AfterViewInit,
  AnimationCallbackEvent,
  Component,
  ElementRef,
  Injector,
  ViewEncapsulation,
  afterNextRender,
  computed,
  inject,
  input,
  output,
  viewChild,
  InputSignal,
  Signal,
  WritableSignal,
  signal,
  effect,
  untracked,
  OutputEmitterRef,
} from '@angular/core';

@Component({
  selector: 'ddr-accordion',
  templateUrl: './ddr-accordion.component.html',
  styleUrl: './ddr-accordion.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class DdrAccordionComponent implements AfterViewInit {
  private readonly injector: Injector = inject(Injector);

  readonly titleAccordion: InputSignal<string> = input.required<string>();
  readonly open: InputSignal<boolean> = input<boolean>(false);
  readonly shadow: InputSignal<boolean> = input<boolean>(true);
  readonly border: InputSignal<boolean> = input<boolean>(true);
  readonly slim: InputSignal<boolean> = input<boolean>(false);

  readonly clickOpen: OutputEmitterRef<boolean> = output<boolean>();

  readonly contentAccordion = viewChild.required<ElementRef<HTMLElement>>('contentAccordion');

  /** Indica si el acordeón está abierto: decide si el contenido se proyecta */
  public openAccordion: WritableSignal<boolean> = signal<boolean>(this.open());
  /** Estado de la animación ('open' | 'close'), derivado de openAccordion */
  public readonly state: Signal<string> = computed(() => (this.openAccordion() ? 'open' : 'close'));
  /** Las animaciones se activan tras el primer render, para no animar el estado inicial */
  public animate: WritableSignal<boolean> = signal<boolean>(false);
  /** El contenido se está cerrando: mantiene las clases de abierto hasta que termina la animación de salida */
  private readonly closing: WritableSignal<boolean> = signal<boolean>(false);
  /** El contenedor del contenido se pinta como abierto (abierto o cerrándose) */
  public readonly contentOpened: Signal<boolean> = computed(() => this.openAccordion() || this.closing());

  /**
   * Angular solo llama a onContentEnter/onContentLeave si las animaciones están activas (no lo están, p. ej., en
   * TestBed). El contenido siempre entra antes de salir, así que si onContentEnter se ha llamado, se llamará a
   * onContentLeave y este podrá desactivar closing.
   */
  private animationCallbacks: boolean = false;
  /** Animación de altura en curso y la función que la da por terminada */
  private currentAnimation: { animation: Animation; complete: () => void } | null = null;

  private readonly ANIMATION_DURATION: number = 400;
  private readonly ANIMATION_EASING: string = 'ease';

  constructor() {
    effect(() => {
      const open: boolean = this.open();
      untracked(() => this.setOpen(open));
    });
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.animate.set(true);
    });
  }

  openClose() {
    this.setOpen(!this.openAccordion());
    this.clickOpen.emit(this.openAccordion());
  }

  /** Cierra el acordeón (con animación) si está abierto */
  close() {
    if (this.openAccordion()) {
      this.openClose();
    }
  }

  /** animate.enter del contenido: despliega la altura del contenedor */
  onContentEnter(event: AnimationCallbackEvent) {
    this.animationCallbacks = true;
    const element: HTMLElement = this.contentAccordion().nativeElement;
    if (!this.canAnimate(element)) {
      event.animationComplete();
      return;
    }
    // Si se pulsa durante el cierre, se despliega desde la altura actual
    const from: Keyframe = this.currentAnimation ? this.currentKeyframe(element) : this.closedKeyframe();
    // Al detener el cierre Angular retira el contenido anterior, así que se mide solo el nuevo
    this.stopAnimation();
    const to: Keyframe = this.currentKeyframe(element);
    this.runAnimation(element, [from, to], () => event.animationComplete());
  }

  /** animate.leave del contenido: pliega la altura del contenedor y después Angular retira el contenido */
  onContentLeave(event: AnimationCallbackEvent) {
    const element: HTMLElement = this.contentAccordion().nativeElement;
    const done = () => {
      this.closing.set(false);
      event.animationComplete();
    };
    if (!this.canAnimate(element)) {
      done();
      return;
    }
    // Altura actual: la natural o, si se pulsa durante la apertura, la que lleva la animación
    const from: Keyframe = this.currentKeyframe(element);
    this.stopAnimation();
    // fill 'forwards' mantiene el contenedor plegado hasta que se pintan las clases de cerrado; luego se descarta
    const animation: Animation = this.runAnimation(element, [from, this.closedKeyframe()], done, 'forwards');
    animation.addEventListener('finish', () =>
      afterNextRender(() => animation.cancel(), { injector: this.injector }),
    );
  }

  private setOpen(open: boolean) {
    if (open === this.openAccordion()) {
      return;
    }
    // Al cerrar se mantienen las clases de abierto hasta que termine la animación de salida (onContentLeave)
    this.closing.set(!open && this.animationCallbacks);
    this.openAccordion.set(open);
  }

  private canAnimate(element: HTMLElement): boolean {
    return (
      this.animate() &&
      typeof element.animate === 'function' &&
      !(typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches)
    );
  }

  private currentKeyframe(element: HTMLElement): Keyframe {
    const style: CSSStyleDeclaration = getComputedStyle(element);
    return { height: style.height, paddingTop: style.paddingTop, paddingBottom: style.paddingBottom };
  }

  private closedKeyframe(): Keyframe {
    return { height: '0px', paddingTop: '0px', paddingBottom: '0px' };
  }

  /**
   * Detiene la animación en curso (si se pulsa durante una animación) y la da por terminada de forma síncrona:
   * el evento 'cancel' de la Web Animations API llega más tarde y Angular debe retirar ya el contenido saliente.
   */
  private stopAnimation() {
    const current = this.currentAnimation;
    if (!current) {
      return;
    }
    this.currentAnimation = null;
    current.complete();
    current.animation.cancel();
  }

  /**
   * Anima el contenedor con la Web Animations API y llama a done al terminar o al cancelarse, para que Angular
   * no se quede esperando.
   */
  private runAnimation(
    element: HTMLElement,
    keyframes: Keyframe[],
    done: () => void,
    fill: FillMode = 'none',
  ): Animation {
    element.style.overflow = 'hidden';
    const animation: Animation = element.animate(keyframes, {
      duration: this.ANIMATION_DURATION,
      easing: this.ANIMATION_EASING,
      fill,
    });
    let completed: boolean = false;
    const complete = () => {
      if (completed) {
        return;
      }
      completed = true;
      // Solo restaura el overflow si no ha empezado otra animación
      if (this.currentAnimation?.animation === animation) {
        this.currentAnimation = null;
        element.style.overflow = '';
      }
      done();
    };
    this.currentAnimation = { animation, complete };
    animation.addEventListener('finish', complete);
    animation.addEventListener('cancel', complete);
    return animation;
  }
}
