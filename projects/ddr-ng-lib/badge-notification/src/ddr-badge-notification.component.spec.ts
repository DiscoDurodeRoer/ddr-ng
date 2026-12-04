import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, beforeEach } from 'vitest';
import { DdrBadgePillComponent } from 'ddr-ng/components/badge-pill';
import { DdrBadgeNotificationComponent } from './ddr-badge-notification.component';

describe('DdrBadgeNotificationComponent', () => {
    let fixture: ComponentFixture<DdrBadgeNotificationComponent>;
    let component: DdrBadgeNotificationComponent;

    const pill = () => fixture.debugElement.query(By.directive(DdrBadgePillComponent));

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DdrBadgeNotificationComponent]
        }).compileComponents();

        fixture = TestBed.createComponent(DdrBadgeNotificationComponent);
        component = fixture.componentInstance;
    });

    it('should have the default values', () => {
        fixture.detectChanges();

        expect(component.numberNotifications(), 'numberNotifications debe ser 0 por defecto').toBe(0);
        expect(component.limitNotifications(), 'limitNotifications debe ser 9 por defecto').toBe(9);
        expect(component.textNotification(), 'textNotification debe estar vacío por defecto').toBe('');
        expect(component.showNotifications(), 'showNotifications debe ser true por defecto').toBe(true);
    });

    it('should render a small, danger and not clickable badge pill', () => {
        fixture.detectChanges();

        expect(pill(), 'Debe pintarse el badge pill').not.toBeNull();
        expect(pill().nativeElement.classList, 'El badge pill debe tener la clase ddr-badge-notification').toContain('ddr-badge-notification');
        const badge = pill().componentInstance as DdrBadgePillComponent;
        expect(badge.type(), 'El badge debe ser de tipo danger').toBe('danger');
        expect(badge.size(), 'El badge debe ser pequeño').toBe('small');
        expect(badge.canClick(), 'El badge no debe ser clicable').toBe(false);
        const span = fixture.debugElement.query(By.css('.ddr-badge')).nativeElement as HTMLElement;
        expect(span.classList, 'Debe tener la clase ddr-badge--danger').toContain('ddr-badge--danger');
        expect(span.classList, 'Debe tener la clase ddr-badge--small').toContain('ddr-badge--small');
        expect(span.classList, 'No debe tener la clase ddr-badge--clickable').not.toContain('ddr-badge--clickable');
    });

    it('should render textNotification as badge text', () => {
        component.textNotification.set('+9');
        fixture.detectChanges();

        expect((pill().componentInstance as DdrBadgePillComponent).text(), 'El badge debe recibir textNotification').toBe('+9');
        expect(pill().nativeElement.textContent.trim(), 'Debe pintarse el texto de la notificación').toBe('+9');
    });

    it('should not render the badge when showNotifications is false', () => {
        component.showNotifications.set(false);
        fixture.detectChanges();

        expect(pill(), 'No debe pintarse el badge pill').toBeNull();
    });
});
