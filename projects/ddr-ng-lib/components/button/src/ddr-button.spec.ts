import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrButtonComponent } from './ddr-button.component';

describe('DdrButtonComponent', () => {
    let fixture: ComponentFixture<DdrButtonComponent>;
    let component: DdrButtonComponent;

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [
                DdrButtonComponent
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(DdrButtonComponent);
        component = fixture.componentInstance;
    });

    it('should click button', () => {
        fixture.detectChanges();

        let button = fixture.debugElement.query(By.css('button')).nativeElement;
        vi.spyOn(component.action, "emit");
        button.dispatchEvent(new Event('click'));
        fixture.detectChanges();
        expect(component.action.emit, 'El evento action debe lanzarse').toHaveBeenCalled();

    });
    it('should not click button', () => {
        fixture.detectChanges();
        fixture.componentRef.setInput('disabled', true);

        let button = fixture.debugElement.query(By.css('button')).nativeElement;
        vi.spyOn(component.action, "emit");
        button.dispatchEvent(new Event('click'));
        fixture.detectChanges();
        expect(component.action.emit, 'El evento action no debe lanzarse').not.toHaveBeenCalled();

    });

    it('should add aria-label also when the button has text', () => {
        fixture.componentRef.setInput('text', 'Marzo');
        fixture.detectChanges();
        let button: HTMLButtonElement = fixture.debugElement.query(By.css('button')).nativeElement;
        expect(button.getAttribute('aria-label'), 'Sin ariaLabel no debe haber aria-label').toBeNull();

        fixture.componentRef.setInput('ariaLabel', 'Seleccionar mes: marzo');
        fixture.detectChanges();
        expect(button.getAttribute('aria-label'), 'Debe usarse el ariaLabel aunque haya texto').toBe('Seleccionar mes: marzo');
    });
    it('should add aria-pressed only when it is defined', () => {
        fixture.detectChanges();
        let button: HTMLButtonElement = fixture.debugElement.query(By.css('button')).nativeElement;
        expect(button.hasAttribute('aria-pressed'), 'Por defecto no debe haber aria-pressed').toBe(false);

        fixture.componentRef.setInput('ariaPressed', true);
        fixture.detectChanges();
        expect(button.getAttribute('aria-pressed'), 'Debe ser true').toBe('true');

        fixture.componentRef.setInput('ariaPressed', false);
        fixture.detectChanges();
        expect(button.getAttribute('aria-pressed'), 'Debe ser false').toBe('false');
    });
    it('should add aria-current only when it is defined', () => {
        fixture.detectChanges();
        let button: HTMLButtonElement = fixture.debugElement.query(By.css('button')).nativeElement;
        expect(button.hasAttribute('aria-current'), 'Por defecto no debe haber aria-current').toBe(false);

        fixture.componentRef.setInput('ariaCurrent', 'date');
        fixture.detectChanges();
        expect(button.getAttribute('aria-current'), 'Debe ser date').toBe('date');

        fixture.componentRef.setInput('ariaCurrent', undefined);
        fixture.detectChanges();
        expect(button.hasAttribute('aria-current'), 'Sin valor debe quitarse').toBe(false);
    });

    describe('contenido y estilos', () => {
        const button = () => fixture.nativeElement.querySelector('button') as HTMLButtonElement;
        const set = (inputs: Record<string, unknown>) => {
            for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
            fixture.detectChanges();
        };

        it('should render the text, the icon on the left and the image', () => {
            set({ text: 'Guardar', icon: 'bi bi-save', img: 'logo.png' });

            expect(button().querySelector('.btn-ddr--text')?.textContent?.trim(), 'Debe mostrarse el texto').toBe('Guardar');
            const icon = button().querySelector('i') as HTMLElement;
            expect(icon.classList.contains('bi-save'), 'Debe mostrarse el icono').toBe(true);
            expect(icon.classList.contains('btn-ddr--icon-left'), 'El icono va a la izquierda por defecto').toBe(true);
            expect(button().firstElementChild, 'El icono debe ir antes del texto').toBe(icon);
            expect(button().querySelector('img')?.getAttribute('src'), 'Debe mostrarse la imagen').toBe('logo.png');
        });

        it('should render the icon on the right with iconPosition right', () => {
            set({ text: 'Siguiente', icon: 'bi bi-arrow-right', iconPosition: 'right' });

            const icon = button().querySelector('i') as HTMLElement;
            expect(icon.classList.contains('btn-ddr--icon-right'), 'El icono debe ir a la derecha').toBe(true);
            expect(button().lastElementChild, 'El icono debe ir después del texto').toBe(icon);
        });

        it('should apply the default classes and type', () => {
            set({});

            expect(button().type, 'Tipo button por defecto').toBe('button');
            expect(button().classList.contains('btn-ddr--mode-default'), 'Modo default').toBe(true);
            expect(button().classList.contains('btn-ddr--small'), 'Tamaño small por defecto').toBe(true);
            expect(button().classList.contains('btn-ddr--border'), 'Con borde por defecto').toBe(true);
            expect(button().classList.contains('btn-ddr--inline'), 'En línea por defecto').toBe(true);
        });

        it('should apply type, mode, size, block, border and transparent', () => {
            set({ type: 'submit', mode: 'danger', size: 'large', block: true, border: false, transparent: true });

            expect(button().type, 'Tipo submit').toBe('submit');
            expect(button().classList.contains('btn-ddr--mode-danger'), 'Modo danger').toBe(true);
            expect(button().classList.contains('btn-ddr--large'), 'Tamaño large').toBe(true);
            expect(button().classList.contains('btn-ddr--block'), 'Ancho completo').toBe(true);
            expect(button().classList.contains('btn-ddr--without-border'), 'Sin borde').toBe(true);
            expect(button().classList.contains('btn-ddr--transparent'), 'Transparente').toBe(true);
        });

        it('should apply the round class only when round is true', () => {
            expect(button().classList.contains('btn-ddr--round'), 'No redondeado por defecto').toBe(false);

            set({ round: true });
            expect(button().classList.contains('btn-ddr--round'), 'Debe tener la clase btn-ddr--round').toBe(true);

            set({ round: false });
            expect(button().classList.contains('btn-ddr--round'), 'Debe quitarse la clase btn-ddr--round').toBe(false);
        });

        it('should place the float button bottom-right by default and in the given position', () => {
            set({ floatButton: true, icon: 'bi bi-plus' });

            expect(button().classList.contains('btn-ddr--float-button'), 'Debe ser flotante').toBe(true);
            expect(button().classList.contains('btn-ddr--float-button--bottom-right'), 'Abajo a la derecha por defecto').toBe(true);

            set({ position: 'top-left' });
            expect(button().classList.contains('btn-ddr--float-button--top-left'), 'Debe usarse la posición indicada').toBe(true);
            expect(button().classList.contains('btn-ddr--float-button--bottom-right'), 'Debe quitarse la posición por defecto').toBe(false);

            set({ position: undefined });
            expect(button().classList.contains('btn-ddr--float-button--bottom-right'), 'Sin posición vuelve a abajo a la derecha').toBe(true);
        });

        it('should add the tooltip on hover', () => {
            set({ text: 'Info', tooltipText: 'Más información' });

            button().dispatchEvent(new MouseEvent('mouseenter'));

            expect((button().querySelector('.ddr-tooltip') as HTMLElement)?.innerText, 'Debe mostrarse el tooltip').toBe('Más información');
            expect(button().querySelector('.ddr-tooltip')?.classList.contains('ddr-tooltip--top'), 'Orientación top por defecto').toBe(true);
        });
    });
});
