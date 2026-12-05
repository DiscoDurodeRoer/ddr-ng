import { Directive, ElementRef, EmbeddedViewRef, HostListener, inject, OnDestroy, OnInit, Renderer2, TemplateRef, ViewContainerRef, input, InputSignal } from '@angular/core';

import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrOrientationTooltip } from 'ddr-ng/types';

@Directive({
  selector: '[ddrTooltip]'
})
export class DdrTooltipDirective implements OnInit, OnDestroy {

  private el: ElementRef = inject(ElementRef);
  private renderer: Renderer2 = inject(Renderer2);
  private containerRef: ViewContainerRef = inject(ViewContainerRef)
  private constants: DdrConstantsService = inject(DdrConstantsService);

  readonly tooltipText: InputSignal<string | undefined> = input<string>();
  readonly tooltipWidth: InputSignal<string | undefined> = input<string>();
  readonly tooltipTemplate: InputSignal<TemplateRef<any> | undefined> = input<TemplateRef<any>>();
  readonly tooltipTemplateData: InputSignal<any> = input<any>();
  readonly tooltipUnderline: InputSignal<boolean> = input<boolean>(false);
  readonly tooltipOrientation: InputSignal<DdrOrientationTooltip> = input<DdrOrientationTooltip>(this.constants.ORIENTATION.TOP);

  private tooltipElement?: HTMLElement;
  private tooltipView?: EmbeddedViewRef<any>;

  ngOnInit(): void {
    if (this.tooltipUnderline()) {
      this.renderer.setStyle(this.el.nativeElement, 'text-decoration-line', 'underline');
      this.renderer.setStyle(this.el.nativeElement, 'text-decoration-style', 'dotted');
      this.renderer.setStyle(this.el.nativeElement, 'text-decoration-thickness', '2px');
    }
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.showTooltip();
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.hideTooltip();
  }

  showTooltip() {

    const tooltipText = this.tooltipText();
    const tooltipTemplate = this.tooltipTemplate();
    if (tooltipText || tooltipTemplate) {
      this.hideTooltip();
      let tooltipElement: HTMLElement;
      if (tooltipTemplate) {
        this.tooltipView = this.containerRef.createEmbeddedView(tooltipTemplate, this.tooltipTemplateData());
        this.tooltipView.detectChanges();
        const rootElement = this.tooltipView.rootNodes.find((node: Node) => node instanceof HTMLElement);
        if (rootElement) {
          tooltipElement = rootElement;
        } else {
          // El template solo tiene texto: se envuelve en un span
          tooltipElement = document.createElement('span');
          this.tooltipView.rootNodes.forEach((node: Node) => tooltipElement.appendChild(node));
        }
      } else {
        tooltipElement = document.createElement('span');
        tooltipElement.innerText = tooltipText || '';
      }
      // Se añaden las clases sin borrar las que ya tenga el template
      tooltipElement.classList.add('ddr-tooltip', 'user-select-none');
      const tooltipWidth = this.tooltipWidth();
      if (tooltipWidth) {
        tooltipElement.style.width = tooltipWidth;
      }
      switch (this.tooltipOrientation()) {
        case this.constants.ORIENTATION.TOP:
          tooltipElement.classList.add('ddr-tooltip--top');
          break;
        case this.constants.ORIENTATION.BOTTOM:
          tooltipElement.classList.add('ddr-tooltip--bottom');
          break;
        case this.constants.ORIENTATION.LEFT:
          tooltipElement.classList.add('ddr-tooltip--left');
          break;
        case this.constants.ORIENTATION.RIGHT:
          tooltipElement.classList.add('ddr-tooltip--right');
          break;
      }
      this.renderer.setStyle(this.el.nativeElement, 'position', 'relative');
      this.el.nativeElement.appendChild(tooltipElement);
      this.tooltipElement = tooltipElement;
    }

  }

  hideTooltip() {
    this.tooltipElement?.remove();
    this.tooltipElement = undefined;
    this.tooltipView?.destroy();
    this.tooltipView = undefined;
  }

  ngOnDestroy(): void {
    this.hideTooltip();
  }


}
