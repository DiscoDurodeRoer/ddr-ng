import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { DdrPaginatorComponent } from './ddr-paginator.component';

describe('DdrPaginatorComponent', () => {
  let component: DdrPaginatorComponent;
  let fixture: ComponentFixture<DdrPaginatorComponent>;
  let emitted: { changePage: number[], previous: number[], next: number[], changePageSize: number[] };

  const set = (inputs: Record<string, unknown>) => {
    for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
    fixture.detectChanges();
  };
  const pageTexts = () => component.buttons().filter(b => !['previous', 'next'].includes(b.value)).map(b => b.text);
  const el = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement | null;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DdrPaginatorComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DdrPaginatorComponent);
    component = fixture.componentInstance;
    emitted = { changePage: [], previous: [], next: [], changePageSize: [] };
    component.changePage.subscribe(v => emitted.changePage.push(v));
    component.previous.subscribe(v => emitted.previous.push(v));
    component.next.subscribe(v => emitted.next.push(v));
    component.changePageSize.subscribe(v => emitted.changePageSize.push(v));
    set({ page: 1, pageSize: 10, totalItems: 100 });
    await fixture.whenStable();
  });

  it('should calculate the total pages', () => {
    expect(component.totalPages(), '100 elementos de 10 en 10 son 10 páginas').toBe(10);

    set({ totalItems: 101 });
    expect(component.totalPages(), 'Con 101 elementos hay 11 páginas').toBe(11);
  });

  it('should not render the buttons when there is only one page', () => {
    set({ totalItems: 5 });

    expect(el('.ddr-paginator__buttons'), 'Con una sola página no hay botones').toBeNull();
  });

  it('should show the first, last and visiblePages pages around the current one', () => {
    expect(pageTexts(), 'En la primera página').toEqual(['1', '2', '3', '4', '10']);

    set({ page: 5 });
    expect(pageTexts(), 'En una página intermedia').toEqual(['1', '4', '5', '6', '10']);

    set({ page: 10 });
    expect(pageTexts(), 'En la última página').toEqual(['1', '7', '8', '9', '10']);

    set({ page: 5, visiblePages: 7 });
    expect(pageTexts(), 'Con visiblePages 7').toEqual(['1', '3', '4', '5', '6', '7', '10']);
  });

  it('should use at least 3 visible pages', () => {
    set({ visiblePages: 1 });

    expect(component.normalizedVisiblePages(), 'visiblePages mínimo es 3').toBe(3);
    expect(pageTexts().length, 'Deben verse 3 páginas').toBe(3);
  });

  it('should change the page and emit changePage', () => {
    component.onPageChange({ text: '4', value: '4' });

    expect(component.page(), 'Debe cambiar la página').toBe(4);
    expect(emitted.changePage, 'Debe emitirse changePage').toEqual([4]);

    component.onPageChange({ text: '4', value: '4' });
    expect(emitted.changePage, 'No debe emitirse si es la misma página').toEqual([4]);
  });

  it('should add the navigation buttons with showNavigation', () => {
    set({ showNavigation: true });
    const buttons = component.buttons();

    expect(buttons[0].value, 'Primer botón: anterior').toBe('previous');
    expect(buttons[0].disabled, 'Anterior deshabilitado en la primera página').toBe(true);
    expect(buttons[buttons.length - 1].value, 'Último botón: siguiente').toBe('next');
    expect(buttons[buttons.length - 1].disabled, 'Siguiente habilitado').toBe(false);
  });

  it('should navigate with previous and next and emit their events', () => {
    component.onPageChange({ text: '', value: 'next' });
    expect(component.page(), 'Siguiente').toBe(2);
    expect(emitted.next, 'Debe emitirse next').toEqual([2]);

    component.onPageChange({ text: '', value: 'previous' });
    expect(component.page(), 'Anterior').toBe(1);
    expect(emitted.previous, 'Debe emitirse previous').toEqual([1]);

    component.onPageChange({ text: '', value: 'previous' });
    expect(component.page(), 'No se puede retroceder desde la primera').toBe(1);

    set({ page: 10 });
    component.onPageChange({ text: '', value: 'next' });
    expect(component.page(), 'No se puede avanzar desde la última').toBe(10);
  });

  it('should show only icons or only text with navigationDisplay', () => {
    set({ showNavigation: true, navigationDisplay: 'icon' });
    expect(component.buttons()[0].text, 'Solo icono: sin texto').toBe('');
    expect(component.buttons()[0].icon, 'Solo icono: con icono').toBe('bi bi-arrow-left');

    set({ navigationDisplay: 'text' });
    expect(component.buttons()[0].icon, 'Solo texto: sin icono').toBe('');
    expect(component.buttons()[0].text, 'Solo texto: con texto').toBeTruthy();
  });

  it('should use zero based values with startZero', () => {
    set({ page: 0, startZero: true });

    expect(component.currentPage(), 'La página 0 es la primera').toBe(1);
    expect(component.buttons()[0], 'El texto empieza en 1 y el valor en 0').toEqual({ text: '1', value: '0' });
  });

  it('should not navigate out of range with startZero', () => {
    set({ page: 0, startZero: true, showNavigation: true });
    expect(component.isFirstPage(), 'La página 0 es la primera').toBe(true);
    expect(component.buttons()[0].disabled, 'Anterior deshabilitado en la primera').toBe(true);

    component.onPageChange({ text: '', value: 'previous' });
    expect(component.page(), 'No se puede retroceder desde la primera').toBe(0);
    expect(emitted.previous, 'No debe emitirse previous').toEqual([]);

    component.onPageChange({ text: '', value: 'next' });
    expect(component.page(), 'Siguiente desde la primera').toBe(1);

    set({ page: 9 });
    expect(component.isLastPage(), 'La página 9 es la última').toBe(true);
    expect(component.buttons().at(-1)?.disabled, 'Siguiente deshabilitado en la última').toBe(true);
    component.onPageChange({ text: '', value: 'next' });
    expect(component.page(), 'No se puede avanzar desde la última').toBe(9);
    expect(emitted.next, 'Solo se emite el next válido').toEqual([1]);
  });

  it('should go to the zero based page with startZero', () => {
    set({ page: 0, startZero: true, showGoToPage: true });
    component.valueInputPage.set(6);
    component.goToPage();
    expect(component.page(), 'La página 6 es el índice 5').toBe(5);
    expect(emitted.changePage, 'Debe emitirse el índice').toEqual([5]);
  });

  it('should show the summary with showSummary', () => {
    set({ showSummary: true, page: 3 });

    expect(el('.ddr-paginator__summary')?.textContent, 'Debe mostrarse el rango y el total').toContain('21-30');
    expect(el('.ddr-paginator__summary')?.textContent, 'Debe mostrarse el total').toContain('100');

    set({ page: 10, totalItems: 95 });
    expect(component.endSummary(), 'El final no supera el total').toBe(95);
  });

  it('should apply the alignment class', () => {
    set({ alignment: 'center' });
    expect(el('.ddr-paginator')?.classList.contains('ddr-paginator--center'), 'Alineación centrada').toBe(true);

    set({ alignment: 'right' });
    expect(el('.ddr-paginator')?.classList.contains('ddr-paginator--right'), 'Alineación derecha').toBe(true);
  });

  it('should select the first pageSizeValues option when the pageSize is not in the list', () => {
    set({ pageSize: 7, pageSizeValues: [10, 25, 50], allowChangePageSize: true });

    expect(component.pageSize(), 'Debe usarse la primera opción').toBe(10);
    expect(el('.ddr-paginator__pagesize'), 'Debe mostrarse el selector de tamaño').not.toBeNull();
  });

  it('should adjust the page when the page size reduces the total pages', () => {
    set({ page: 10, pageSizeValues: [10, 50] });

    component.onChangePageSize({ label: '50', value: 50 });

    expect(component.pageSize(), 'Debe cambiar el tamaño').toBe(50);
    expect(component.page(), 'La página se ajusta a la última disponible').toBe(2);
    expect(emitted.changePageSize, 'Debe emitirse changePageSize').toEqual([50]);
  });

  it('should go to the page of the input with showGoToPage', () => {
    set({ showGoToPage: true });
    expect(el('.ddr-paginator__gotopage'), 'Debe mostrarse ir a página').not.toBeNull();

    component.valueInputPage.set(11);
    expect(component.disabledButtonGoToPage(), 'Una página fuera de rango deshabilita el botón').toBe(true);

    component.valueInputPage.set(6);
    expect(component.disabledButtonGoToPage(), 'Una página válida habilita el botón').toBe(false);
    component.goToPage();

    expect(component.page(), 'Debe ir a la página').toBe(6);
    expect(emitted.changePage, 'Debe emitirse changePage').toEqual([6]);
  });
});
