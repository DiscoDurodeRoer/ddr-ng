import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { expect, describe, it, vi, beforeEach, afterEach } from 'vitest';
import { DdrAction } from 'ddr-ng/models';
import { DdrButtonSplitComponent } from './ddr-button-split.component';

describe('DdrButtonSplitComponent', () => {
  let fixture: ComponentFixture<DdrButtonSplitComponent<number>>;
  let component: DdrButtonSplitComponent<number>;

  const actions: DdrAction<number>[] = [
    { label: 'Editar', value: 'edit', icon: 'bi bi-pencil' },
    { label: 'Borrar', value: 'delete', icon: 'bi bi-trash' },
    { label: 'Imagen', value: 'image', img: 'assets/img.png' },
  ];

  const query = (selector: string): HTMLElement | null => fixture.nativeElement.querySelector(selector);
  const queryAll = (selector: string): HTMLElement[] =>
    Array.from(fixture.nativeElement.querySelectorAll(selector));
  const principalButton = () =>
    fixture.nativeElement.querySelector('.ddr-button-split__action-principal button') as HTMLButtonElement | null;
  const toggleButton = () =>
    fixture.nativeElement.querySelector('ddr-button:not(.ddr-button-split__action-principal) button') as
      | HTMLButtonElement
      | null;
  const settle = async () => {
    // Deja terminar la animación de salida del panel (overlayAnimation)
    await vi.runAllTimersAsync();
    await fixture.whenStable();
    fixture.detectChanges();
  };
  const openPanel = () => {
    toggleButton()?.click();
    vi.advanceTimersByTime(100);
    fixture.detectChanges();
  };

  beforeEach(async () => {
    vi.useFakeTimers();
    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, DdrButtonSplitComponent],
      providers: [provideHttpClient(withXhr())],
    }).compileComponents();

    fixture = TestBed.createComponent(DdrButtonSplitComponent<number>);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('render', () => {
    it('should render nothing without actions', () => {
      fixture.detectChanges();

      expect(component).toBeTruthy();
      expect(query('.ddr-button-split'), 'No debe pintar el componente sin acciones').toBeNull();
    });

    it('should render only the principal button with a single action', () => {
      fixture.componentRef.setInput('actions', [actions[0]]);
      fixture.detectChanges();

      expect(principalButton()?.textContent?.trim(), 'Debe mostrar la etiqueta de la primera acción').toBe('Editar');
      expect(principalButton()?.querySelector('i.bi-pencil'), 'Debe mostrar el icono de la acción').not.toBeNull();
      expect(toggleButton(), 'No debe mostrar el botón de opciones').toBeNull();
      expect(
        query('.ddr-button-split__action-principal--more-actions'),
        'No debe marcar que hay más acciones',
      ).toBeNull();
    });

    it('should render the principal and the options button with several actions', () => {
      fixture.componentRef.setInput('actions', actions);
      fixture.detectChanges();

      expect(principalButton()?.textContent?.trim()).toBe('Editar');
      expect(
        query('.ddr-button-split__action-principal--more-actions'),
        'Debe marcar que hay más acciones',
      ).not.toBeNull();
      expect(toggleButton(), 'Debe mostrar el botón de opciones').not.toBeNull();
      expect(toggleButton()?.querySelector('i.bi-caret-down-fill'), 'Debe usar el icono por defecto').not.toBeNull();
      expect(query('.ddr-button-split__action-secondaries-no-border-left'), 'Sin borde izquierdo').not.toBeNull();
      expect(query('.ddr-button-split__options'), 'El panel debe estar cerrado').toBeNull();
    });
  });

  describe('inputs', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('actions', actions);
    });

    it('should apply transparent and border classes', () => {
      fixture.detectChanges();
      const container = query('.ddr-button-split');
      expect(container?.classList, 'No debe ser transparente por defecto').not.toContain(
        'ddr-button-split--transparent',
      );
      expect(container?.classList, 'Debe tener borde por defecto').not.toContain('ddr-button-split--without-border');

      fixture.componentRef.setInput('transparent', true);
      fixture.componentRef.setInput('border', false);
      fixture.detectChanges();

      expect(container?.classList, 'Debe ser transparente').toContain('ddr-button-split--transparent');
      expect(container?.classList, 'No debe tener borde').toContain('ddr-button-split--without-border');
    });

    it('should show only the icon of the first action when showFirstOnlyIcon is true', () => {
      fixture.componentRef.setInput('showFirstOnlyIcon', true);
      fixture.detectChanges();

      expect(principalButton()?.textContent?.trim(), 'No debe mostrar texto').toBe('');
      expect(principalButton()?.querySelector('i.bi-pencil'), 'Debe mostrar el icono').not.toBeNull();
    });

    it('should hide the principal button when showFirst is false', () => {
      fixture.componentRef.setInput('actions', [actions[0]]);
      fixture.componentRef.setInput('showFirst', false);
      fixture.detectChanges();

      expect(principalButton(), 'No debe mostrar el botón principal').toBeNull();
      expect(toggleButton(), 'Debe mostrar el botón de opciones aunque haya una sola acción').not.toBeNull();
      expect(query('ddr-button.ddr-button-split__action-secondaries'), 'Debe tener la clase secondaries').not.toBeNull();
    });

    it('should use a custom options icon', () => {
      fixture.componentRef.setInput('iconShowOptions', 'bi bi-three-dots');
      fixture.detectChanges();

      expect(toggleButton()?.querySelector('i.bi-three-dots'), 'Debe usar el icono personalizado').not.toBeNull();
    });

    it('should apply the size to the buttons', () => {
      fixture.componentRef.setInput('size', 'large');
      fixture.detectChanges();

      expect(principalButton()?.classList, 'El botón principal debe ser large').toContain('btn-ddr--large');
      expect(toggleButton()?.classList, 'El botón de opciones debe ser large').toContain('btn-ddr--large');
    });

    it('should render the img of the first action', () => {
      fixture.componentRef.setInput('actions', [actions[2], actions[0]]);
      fixture.detectChanges();

      expect(principalButton()?.querySelector('img')?.getAttribute('src'), 'Debe pintar la imagen').toBe(
        'assets/img.png',
      );
    });

    it('should disable the buttons and not emit when disabled', () => {
      fixture.componentRef.setInput('disabled', true);
      fixture.detectChanges();
      vi.spyOn(component.selectAction, 'emit');
      vi.spyOn(component.openActions, 'emit');

      expect(principalButton()?.disabled, 'El botón principal debe estar deshabilitado').toBe(true);
      expect(toggleButton()?.disabled, 'El botón de opciones debe estar deshabilitado').toBe(true);

      principalButton()?.click();
      toggleButton()?.click();
      vi.advanceTimersByTime(100);
      fixture.detectChanges();

      expect(component.selectAction.emit, 'No debe emitir selectAction').not.toHaveBeenCalled();
      expect(component.openActions.emit, 'No debe emitir openActions').not.toHaveBeenCalled();
      expect(query('.ddr-button-split__options'), 'No debe abrir el panel').toBeNull();
    });
  });

  describe('outputs', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('actions', actions);
      fixture.detectChanges();
      vi.spyOn(component.selectAction, 'emit');
      vi.spyOn(component.openActions, 'emit');
    });

    it('should emit the first action when clicking the principal button', () => {
      principalButton()?.click();
      fixture.detectChanges();

      expect(component.selectAction.emit, 'Debe emitir la primera acción').toHaveBeenCalledWith(actions[0]);
      expect(component.openActions.emit, 'Debe emitir openActions con false').toHaveBeenCalledWith(false);
    });

    it('should open the options panel after a delay and emit openActions', () => {
      toggleButton()?.click();
      fixture.detectChanges();
      expect(query('.ddr-button-split__options'), 'El panel no se abre inmediatamente').toBeNull();

      vi.advanceTimersByTime(100);
      fixture.detectChanges();

      expect(component.showOptions(), 'showOptions debe ser true').toBe(true);
      expect(component.openActions.emit, 'Debe emitir openActions con true').toHaveBeenCalledWith(true);
      const panel = query('.ddr-button-split__options');
      expect(panel?.classList, 'Debe tener la posición por defecto').toContain(
        'ddr-button-split__options--position-bottom-right',
      );
      expect(panel?.classList, 'Debe mostrar texto').toContain('ddr-button-split__options--with-text');
      expect(
        queryAll('.ddr-button-split__options li').map((li) => li.textContent?.trim()),
        'Debe listar todas las acciones',
      ).toEqual(['Editar', 'Borrar', 'Imagen']);
      expect(query('.ddr-button-split__options li i.bi-trash'), 'Debe pintar el icono').not.toBeNull();
      expect(query('.ddr-button-split__options li img')?.getAttribute('src'), 'Debe pintar la imagen').toBe(
        'assets/img.png',
      );
    });

    it('should emit the clicked option and close the panel', async () => {
      openPanel();

      queryAll('.ddr-button-split__options li')[1].click();
      fixture.detectChanges();
      await settle();

      expect(component.selectAction.emit, 'Debe emitir la acción pulsada').toHaveBeenCalledWith(actions[1]);
      expect(component.openActions.emit, 'Debe emitir openActions con false').toHaveBeenLastCalledWith(false);
      expect(query('.ddr-button-split__options'), 'El panel debe cerrarse').toBeNull();
    });

    it('should close the panel when clicking the options button again', async () => {
      openPanel();

      toggleButton()?.click();
      vi.advanceTimersByTime(100);
      fixture.detectChanges();
      await settle();

      expect(query('.ddr-button-split__options'), 'El panel debe cerrarse').toBeNull();
      expect(component.openActions.emit, 'Debe emitir true y luego false una sola vez').toHaveBeenCalledTimes(2);
      expect(component.openActions.emit).toHaveBeenLastCalledWith(false);
    });

    it('should close the panel when clicking outside', async () => {
      openPanel();

      document.body.click();
      fixture.detectChanges();
      expect(query('.ddr-button-split__options'), 'El cierre se hace con retardo').not.toBeNull();

      vi.advanceTimersByTime(100);
      fixture.detectChanges();
      await settle();

      expect(query('.ddr-button-split__options'), 'El panel debe cerrarse').toBeNull();
      expect(component.openActions.emit).toHaveBeenLastCalledWith(false);
    });

    it('should not emit openActions when hiding an already closed panel', () => {
      component.hideOptions();
      vi.advanceTimersByTime(100);

      expect(component.openActions.emit, 'No debe emitir si el panel ya estaba cerrado').not.toHaveBeenCalled();
    });
  });

  describe('options panel', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('actions', actions);
    });

    it('should hide the first action in the options when showFirstInOptions is false', () => {
      fixture.componentRef.setInput('showFirstInOptions', false);
      fixture.detectChanges();
      openPanel();

      expect(
        queryAll('.ddr-button-split__options li').map((li) => li.textContent?.trim()),
        'No debe listar la primera acción',
      ).toEqual(['Borrar', 'Imagen']);
    });

    it('should show only icons when showOnlyIcon is true', () => {
      fixture.componentRef.setInput('showOnlyIcon', true);
      fixture.detectChanges();
      openPanel();

      expect(query('.ddr-button-split__options')?.classList, 'No debe tener la clase with-text').not.toContain(
        'ddr-button-split__options--with-text',
      );
      expect(
        queryAll('.ddr-button-split__options li').map((li) => li.textContent?.trim()),
        'No debe mostrar textos',
      ).toEqual(['', '', '']);
      expect(queryAll('.ddr-button-split__options li .col-12').length, 'Debe usar la columna de iconos').toBe(3);
    });

    it('should apply the position class', () => {
      fixture.componentRef.setInput('position', 'top-left');
      fixture.detectChanges();
      openPanel();

      expect(query('.ddr-button-split__options')?.classList, 'Debe usar la posición indicada').toContain(
        'ddr-button-split__options--position-top-left',
      );
    });
  });
});
