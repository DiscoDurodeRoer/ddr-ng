import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expect, describe, it, beforeEach, afterEach, vi } from 'vitest';
import { DdrClickOutsideDirective } from './ddr-click-outside.directive';

@Component({
    imports: [DdrClickOutsideDirective],
    template: `
        <div class="inside" ddrClickOutside
            [clickOutsideEnabled]="enabled()"
            [clickOutsideDelay]="delay()"
            (clickOutside)="events.push($event)">
            <span class="inside-child">Dentro</span>
        </div>
        <button class="outside">Fuera</button>
    `
})
class ClickOutsideHostComponent {
    readonly enabled = signal<boolean>(true);
    readonly delay = signal<number | undefined>(undefined);
    events: MouseEvent[] = [];
}

describe('DdrClickOutsideDirective', () => {
    let fixture: ComponentFixture<ClickOutsideHostComponent>;
    let host: ClickOutsideHostComponent;

    const click = (selector: string) => (fixture.nativeElement.querySelector(selector) as HTMLElement).click();

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ClickOutsideHostComponent]
        }).compileComponents();

        fixture = TestBed.createComponent(ClickOutsideHostComponent);
        host = fixture.componentInstance;
        // El listener es de document: el host tiene que estar en el DOM
        document.body.appendChild(fixture.nativeElement);
        fixture.detectChanges();
    });

    afterEach(() => {
        fixture.nativeElement.remove();
        vi.useRealTimers();
    });

    it('should emit clickOutside when clicking outside the element', () => {
        click('.outside');

        expect(host.events.length, 'Debe emitirse un evento al hacer click fuera').toBe(1);
        expect(host.events[0], 'Debe emitirse el MouseEvent del click').toBeInstanceOf(MouseEvent);
    });

    it('should not emit when clicking on the element or its children', () => {
        click('.inside');
        click('.inside-child');

        expect(host.events.length, 'No debe emitirse al hacer click dentro').toBe(0);
    });

    it('should not emit when clickOutsideEnabled is false', () => {
        host.enabled.set(false);
        fixture.detectChanges();

        click('.outside');

        expect(host.events.length, 'No debe emitirse si está deshabilitado').toBe(0);
    });

    it('should delay the emission when clickOutsideDelay is set', () => {
        vi.useFakeTimers();
        host.delay.set(200);
        fixture.detectChanges();

        click('.outside');
        expect(host.events.length, 'No debe emitirse antes del retraso').toBe(0);

        vi.advanceTimersByTime(200);
        expect(host.events.length, 'Debe emitirse tras el retraso').toBe(1);
    });
});
