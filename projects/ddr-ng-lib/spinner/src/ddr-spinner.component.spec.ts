import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, beforeEach } from 'vitest';
import { DdrSpinnerComponent } from './ddr-spinner.component';

describe('DdrSpinnerComponent', () => {
    let fixture: ComponentFixture<DdrSpinnerComponent>;
    let component: DdrSpinnerComponent;

    const spinner = () => fixture.debugElement.query(By.css('.ddr-spinner')).nativeElement as HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DdrSpinnerComponent]
        }).compileComponents();

        fixture = TestBed.createComponent(DdrSpinnerComponent);
        component = fixture.componentInstance;
    });

    it('should render as a full overlay with the default spinner by default', () => {
        fixture.detectChanges();

        expect(component.pathImg(), 'pathImg debe estar vacío por defecto').toBe('');
        expect(component.embedded(), 'embedded debe ser false por defecto').toBe(false);
        expect(spinner().classList, 'Debe tener la clase ddr-spinner--overlay').toContain('ddr-spinner--overlay');
        expect(spinner().classList, 'Debe tener la clase ddr-overlay').toContain('ddr-overlay');
        expect(spinner().classList, 'No debe tener la clase embebida').not.toContain('ddr-spinner--overlay-embedded');
        expect(fixture.debugElement.query(By.css('.ddr-spinner--overlay__spinner')), 'Debe pintarse el contenedor del spinner').not.toBeNull();
        expect(fixture.debugElement.query(By.css('.ddr-spinner__spinner-default[role="status"]')), 'Debe pintarse el spinner por defecto').not.toBeNull();
        expect(fixture.debugElement.query(By.css('img')), 'No debe pintarse imagen').toBeNull();
    });

    it('should render the embedded classes when embedded is true', () => {
        component.embedded.set(true);
        fixture.detectChanges();

        expect(spinner().classList, 'Debe tener la clase ddr-spinner--overlay-embedded').toContain('ddr-spinner--overlay-embedded');
        expect(spinner().classList, 'Debe tener la clase ddr-overlay-embedded').toContain('ddr-overlay-embedded');
        expect(spinner().classList, 'No debe tener la clase ddr-spinner--overlay').not.toContain('ddr-spinner--overlay');
        expect(spinner().classList, 'No debe tener la clase ddr-overlay').not.toContain('ddr-overlay');
        expect(fixture.debugElement.query(By.css('.ddr-spinner--overlay-embedded__spinner-embedded')), 'Debe pintarse el contenedor embebido').not.toBeNull();
        expect(fixture.debugElement.query(By.css('.ddr-spinner--overlay__spinner')), 'No debe pintarse el contenedor de overlay').toBeNull();
    });

    it('should render an image instead of the default spinner when pathImg is set', () => {
        component.pathImg.set('/img/spinner.gif');
        fixture.detectChanges();

        const img = fixture.debugElement.query(By.css('img'));
        expect(img, 'Debe pintarse la imagen').not.toBeNull();
        expect(img.nativeElement.getAttribute('src'), 'La imagen debe usar pathImg').toBe('/img/spinner.gif');
        expect(img.nativeElement.getAttribute('alt'), 'La imagen debe tener texto alternativo').toBe('spinner');
        expect(fixture.debugElement.query(By.css('.ddr-spinner__spinner-default')), 'No debe pintarse el spinner por defecto').toBeNull();
    });

    it('should go back to the default spinner when pathImg is cleared', () => {
        component.pathImg.set('/img/spinner.gif');
        fixture.detectChanges();

        component.pathImg.set('');
        fixture.detectChanges();

        expect(fixture.debugElement.query(By.css('img')), 'No debe pintarse la imagen').toBeNull();
        expect(fixture.debugElement.query(By.css('.ddr-spinner__spinner-default')), 'Debe pintarse el spinner por defecto').not.toBeNull();
    });
});
