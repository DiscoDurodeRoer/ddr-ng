import { Component, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expect, describe, it, beforeEach } from 'vitest';
import { DdrBadgeNotificationDirective } from './ddr-badge-notification.directive';

@Component({
    imports: [DdrBadgeNotificationDirective],
    template: `
        <div class="host-notification"
            ddrNotification
            [numberNotifications]="numberNotifications()"
            [limitNotifications]="limitNotifications()"
            [showNotifications]="showNotifications()"
            [elementToInsert]="elementToInsert()"
            [positionTop]="positionTop()"
            [positionRight]="positionRight()">
            <span class="host-inner">Campana</span>
        </div>
    `
})
class BadgeNotificationHostComponent {
    readonly numberNotifications = signal<number>(0);
    readonly limitNotifications = signal<number>(9);
    readonly showNotifications = signal<boolean>(true);
    readonly elementToInsert = signal<string>('');
    readonly positionTop = signal<string>('');
    readonly positionRight = signal<string>('');
    readonly directive = viewChild.required(DdrBadgeNotificationDirective);
}

describe('DdrBadgeNotificationDirective', () => {
    let fixture: ComponentFixture<BadgeNotificationHostComponent>;
    let host: BadgeNotificationHostComponent;

    const hostElement = () => fixture.nativeElement.querySelector('.host-notification') as HTMLElement;
    const badges = () => Array.from(fixture.nativeElement.querySelectorAll('ddr-badge-notification')) as HTMLElement[];
    const badgeText = () => badges()[0].querySelector('.ddr-badge')?.textContent?.trim();

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [BadgeNotificationHostComponent]
        }).compileComponents();

        fixture = TestBed.createComponent(BadgeNotificationHostComponent);
        host = fixture.componentInstance;
    });

    it('should insert the badge inside the element with the default position', () => {
        fixture.detectChanges();

        expect(badges().length, 'Debe pintarse un badge').toBe(1);
        expect(badges()[0].parentElement, 'El badge debe insertarse dentro del elemento').toBe(hostElement());
        expect(hostElement().style.position, 'El elemento debe pasar a position relative').toBe('relative');
        expect(badges()[0].style.position, 'El badge debe tener position absolute').toBe('absolute');
        expect(badges()[0].style.top, 'El badge debe tener el top por defecto').toBe('calc(0% - 10px)');
        expect(badges()[0].style.right, 'El badge debe tener el right por defecto').toBe('calc(0% - 10px)');
    });

    it('should show 0 by default', () => {
        fixture.detectChanges();

        expect(host.directive().textNotification(), 'El texto por defecto debe ser 0').toBe('0');
        expect(badgeText(), 'Debe pintarse 0').toBe('0');
    });

    it('should show the number of notifications when it does not exceed the limit', () => {
        host.numberNotifications.set(5);
        fixture.detectChanges();
        expect(badgeText(), 'Debe pintarse el número de notificaciones').toBe('5');

        host.numberNotifications.set(9);
        fixture.detectChanges();
        expect(badgeText(), 'Con el número igual al límite debe pintarse el número').toBe('9');
    });

    it('should show +limit when the number exceeds the limit', () => {
        host.numberNotifications.set(10);
        fixture.detectChanges();
        expect(badgeText(), 'Debe pintarse +9 al superar el límite por defecto').toBe('+9');

        host.limitNotifications.set(99);
        host.numberNotifications.set(150);
        fixture.detectChanges();
        expect(host.directive().textNotification(), 'textNotification debe ser +99').toBe('+99');
        expect(badgeText(), 'Debe pintarse +99 con un límite personalizado').toBe('+99');
    });

    it('should keep a single badge when the inputs change', () => {
        fixture.detectChanges();
        for (const value of [1, 2, 3]) {
            host.numberNotifications.set(value);
            fixture.detectChanges();
        }

        expect(badges().length, 'Solo debe haber un badge').toBe(1);
        expect(badgeText(), 'Debe pintarse el último valor').toBe('3');
    });

    it('should not render the badge pill when showNotifications is false', () => {
        host.numberNotifications.set(3);
        host.showNotifications.set(false);
        fixture.detectChanges();

        expect(badges()[0].querySelector('ddr-badge-pill'), 'No debe pintarse el badge pill').toBeNull();

        host.showNotifications.set(true);
        fixture.detectChanges();
        expect(badgeText(), 'Debe volver a pintarse al activar showNotifications').toBe('3');
    });

    it('should apply positionTop and positionRight', () => {
        host.positionTop.set('5px');
        host.positionRight.set('15px');
        fixture.detectChanges();

        expect(badges()[0].style.top, 'Debe aplicarse positionTop').toBe('5px');
        expect(badges()[0].style.right, 'Debe aplicarse positionRight').toBe('15px');
    });

    it('should insert the badge inside the element matched by elementToInsert', () => {
        host.elementToInsert.set('.host-inner');
        fixture.detectChanges();

        const inner = fixture.nativeElement.querySelector('.host-inner') as HTMLElement;
        expect(badges().length, 'Debe pintarse un badge').toBe(1);
        expect(badges()[0].parentElement, 'El badge debe insertarse dentro de elementToInsert').toBe(inner);
        expect(hostElement().style.position, 'El elemento con la directiva debe pasar a position relative').toBe('relative');
    });
});
