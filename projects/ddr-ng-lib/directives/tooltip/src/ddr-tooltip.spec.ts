import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expect, describe, it, beforeEach } from 'vitest';
import { DdrOrientationTooltip } from 'ddr-ng/types';
import { DdrTooltipDirective } from './ddr-tooltip.directive';

@Component({
    imports: [DdrTooltipDirective],
    template: `
        <span class="text" ddrTooltip
            [tooltipText]="text()"
            [tooltipWidth]="width()"
            [tooltipOrientation]="orientation()"
            [tooltipUnderline]="underline">Texto</span>
        <span class="template" ddrTooltip [tooltipTemplate]="tpl" [tooltipTemplateData]="{ $implicit: 'Fernando' }">Plantilla</span>
        <span class="empty" ddrTooltip>Sin tooltip</span>
        <ng-template #tpl let-name><div class="custom">Hola {{ name }}</div></ng-template>
    `
})
class TooltipHostComponent {
    readonly text = signal<string | undefined>('Información');
    readonly width = signal<string | undefined>(undefined);
    readonly orientation = signal<DdrOrientationTooltip>('top');
    underline = false;
}

describe('DdrTooltipDirective', () => {
    let fixture: ComponentFixture<TooltipHostComponent>;
    let host: TooltipHostComponent;

    const el = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement;
    const hover = (selector: string) => el(selector).dispatchEvent(new MouseEvent('mouseenter'));
    const leave = (selector: string) => el(selector).dispatchEvent(new MouseEvent('mouseleave'));
    const tooltip = (selector: string) => el(selector).querySelector('.ddr-tooltip') as HTMLElement | null;

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [TooltipHostComponent] }).compileComponents();
        fixture = TestBed.createComponent(TooltipHostComponent);
        host = fixture.componentInstance;
    });

    it('should show the tooltip text on mouseenter and hide it on mouseleave', () => {
        fixture.detectChanges();

        expect(tooltip('.text'), 'No debe haber tooltip antes de pasar el ratón').toBeNull();

        hover('.text');
        expect(tooltip('.text')?.innerText ?? tooltip('.text')?.textContent, 'Debe mostrarse el texto del tooltip').toBe('Información');
        expect(tooltip('.text')?.classList.contains('ddr-tooltip--top'), 'Orientación por defecto top').toBe(true);
        expect(el('.text').style.position, 'El elemento debe quedar con position relative').toBe('relative');

        leave('.text');
        expect(tooltip('.text'), 'Debe ocultarse al salir el ratón').toBeNull();
    });

    it('should apply tooltipOrientation and tooltipWidth', () => {
        host.orientation.set('right');
        host.width.set('250px');
        fixture.detectChanges();

        hover('.text');

        expect(tooltip('.text')?.classList.contains('ddr-tooltip--right'), 'Debe aplicarse la orientación').toBe(true);
        expect(tooltip('.text')?.style.width, 'Debe aplicarse el ancho').toBe('250px');
    });

    it('should render the tooltipTemplate with tooltipTemplateData', () => {
        fixture.detectChanges();

        hover('.template');

        const element = tooltip('.template');
        expect(element, 'Debe mostrarse el template').not.toBeNull();
        expect(element?.classList.contains('ddr-tooltip'), 'El nodo del template debe llevar la clase del tooltip').toBe(true);
        expect(element?.classList.contains('custom'), 'Debe conservar las clases del template').toBe(true);
        expect(element?.textContent?.trim(), 'Debe recibir los datos del template').toBe('Hola Fernando');
    });

    it('should remove the template view when the tooltip is hidden', () => {
        fixture.detectChanges();

        hover('.template');
        leave('.template');
        leave('.template');
        expect(tooltip('.template'), 'Debe ocultarse el template').toBeNull();

        hover('.template');
        hover('.template');
        expect(el('.template').querySelectorAll('.ddr-tooltip').length, 'Solo debe haber un tooltip').toBe(1);
        expect(fixture.nativeElement.querySelectorAll('.custom').length, 'No deben quedar vistas del template sueltas').toBe(1);
    });

    it('should not show anything without text or template', () => {
        fixture.detectChanges();

        hover('.empty');

        expect(tooltip('.empty'), 'No debe mostrarse tooltip sin texto ni template').toBeNull();
    });

    it('should underline the element when tooltipUnderline is true', () => {
        host.underline = true;
        fixture.detectChanges();

        expect(el('.text').style.textDecorationLine, 'Debe subrayarse el elemento').toBe('underline');
        expect(el('.text').style.textDecorationStyle, 'El subrayado debe ser punteado').toBe('dotted');
    });
});
