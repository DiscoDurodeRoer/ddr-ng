import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, beforeEach } from 'vitest';
import { DdrTabsComponent } from './ddr-tabs.component';
import { DdrTabItemComponent } from './components/ddr-tab-item/ddr-tab-item.component';

@Component({
  imports: [DdrTabsComponent, DdrTabItemComponent],
  template: `
    <ddr-tabs [vertical]="vertical()" (changeTab)="onChangeTab($event)">
      <ddr-tab-item titleTab="Inicio" icon="bi bi-house">
        <ng-template #tabContent><p class="content-1">Contenido 1</p></ng-template>
      </ddr-tab-item>
      <ddr-tab-item [titleTab]="secondTitle()" [counter]="counter()">
        <ng-template #tabContent><p class="content-2">Contenido 2</p></ng-template>
      </ddr-tab-item>
      @if (showThird()) {
        <ddr-tab-item titleTab="Tercera">
          <ng-template #tabContent><p class="content-3">Contenido 3</p></ng-template>
        </ddr-tab-item>
      }
    </ddr-tabs>
  `,
})
class TabsHostComponent {
  readonly secondTitle = signal<string>('Perfil');
  readonly showThird = signal<boolean>(true);
  readonly vertical = signal<boolean>(false);
  readonly counter = signal<number | undefined>(undefined);
  readonly events: number[] = [];

  onChangeTab(index: number) {
    this.events.push(index);
  }
}

@Component({
  imports: [DdrTabsComponent],
  template: `<ddr-tabs (changeTab)="events.push($event)" />`,
})
class EmptyTabsHostComponent {
  readonly events: number[] = [];
}

@Component({
  imports: [DdrTabsComponent, DdrTabItemComponent],
  template: `
    <ddr-tabs>
      <ddr-tab-item titleTab="Sin contenido" />
    </ddr-tabs>
  `,
})
class NoTemplateTabsHostComponent {}

describe('DdrTabsComponent', () => {
  describe('with tabs', () => {
    let fixture: ComponentFixture<TabsHostComponent>;
    let host: TabsHostComponent;

    const tabs = (): DdrTabsComponent =>
      fixture.debugElement.query(By.directive(DdrTabsComponent)).componentInstance;
    const titles = () => fixture.debugElement.queryAll(By.css('.ddr-tabs__title'));
    const query = (selector: string): HTMLElement | null => fixture.nativeElement.querySelector(selector);

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [TabsHostComponent],
      }).compileComponents();

      fixture = TestBed.createComponent(TabsHostComponent);
      host = fixture.componentInstance;
      fixture.detectChanges();
    });

    it('should create and render a title per tab item', () => {
      expect(tabs()).toBeTruthy();
      expect(tabs().tabsItems().length, 'Debe detectar los 3 ddr-tab-item proyectados').toBe(3);
      expect(
        titles().map((t) => t.nativeElement.textContent.trim()),
        'Debe pintar el título de cada pestaña',
      ).toEqual(['Inicio', 'Perfil', 'Tercera']);
    });

    it('should render the icon only for tabs that define it', () => {
      const icons = fixture.nativeElement.querySelectorAll('.ddr-tabs__title i');

      expect(icons.length, 'Solo la primera pestaña tiene icono').toBe(1);
      expect(icons[0].className, 'El icono debe incluir sus clases y el margen').toBe('bi bi-house me-2');
    });

    it('should open the first tab after init and emit its index', () => {
      expect(host.events, 'Debe emitir changeTab con el índice 0 al iniciar').toEqual([0]);
      expect(titles()[0].nativeElement.classList, 'La primera pestaña debe estar seleccionada').toContain(
        'ddr-tabs__title--selected',
      );
      expect(query('.ddr-tabs__content .content-1'), 'Debe pintar el contenido de la primera pestaña').not.toBeNull();
      expect(query('.content-2'), 'No debe pintar el contenido de otras pestañas').toBeNull();
    });

    it('should change the selected tab and its content on click', () => {
      titles()[1].triggerEventHandler('click');
      fixture.detectChanges();

      expect(host.events, 'Debe emitir changeTab con el índice 1').toEqual([0, 1]);
      expect(titles()[0].nativeElement.classList, 'La primera pestaña ya no debe estar seleccionada').not.toContain(
        'ddr-tabs__title--selected',
      );
      expect(titles()[1].nativeElement.classList, 'La segunda pestaña debe estar seleccionada').toContain(
        'ddr-tabs__title--selected',
      );
      expect(query('.content-1'), 'No debe pintar el contenido anterior').toBeNull();
      expect(query('.ddr-tabs__content .content-2'), 'Debe pintar el contenido de la segunda pestaña').not.toBeNull();
    });

    it('should keep a single tab item opened', () => {
      titles()[2].triggerEventHandler('click');
      fixture.detectChanges();

      expect(
        tabs().tabsItems().map((t) => t.open()),
        'Solo la pestaña pulsada debe estar abierta',
      ).toEqual([false, false, true]);
      expect(fixture.nativeElement.querySelectorAll('.ddr-tabs__title--selected').length).toBe(1);
    });

    it('should emit again when clicking the already selected tab', () => {
      titles()[0].triggerEventHandler('click');
      fixture.detectChanges();

      expect(host.events, 'Debe volver a emitir el índice 0').toEqual([0, 0]);
      expect(query('.content-1'), 'Debe seguir pintando el contenido').not.toBeNull();
    });

    it('should open a tab by index', () => {
      tabs().openByIndex(2);
      fixture.detectChanges();

      expect(host.events, 'Debe emitir changeTab con el índice 2').toEqual([0, 2]);
      expect(titles()[2].nativeElement.classList).toContain('ddr-tabs__title--selected');
      expect(query('.ddr-tabs__content .content-3'), 'Debe pintar el contenido de la tercera pestaña').not.toBeNull();
    });

    it('should update the title when the tab item input changes', () => {
      host.secondTitle.set('Ajustes');
      fixture.detectChanges();

      expect(titles()[1].nativeElement.textContent.trim(), 'Debe actualizar el título').toBe('Ajustes');
    });

    it('should react to tab items added or removed dynamically', () => {
      host.showThird.set(false);
      fixture.detectChanges();

      expect(tabs().tabsItems().length, 'Debe quedar con 2 pestañas').toBe(2);
      expect(titles().length).toBe(2);

      host.showThird.set(true);
      fixture.detectChanges();

      expect(tabs().tabsItems().length, 'Debe volver a tener 3 pestañas').toBe(3);
      expect(titles()[2].nativeElement.textContent.trim()).toBe('Tercera');
    });

    it('should be horizontal by default and vertical with the vertical input', () => {
      const root = query('.ddr-tabs')!;
      expect(root.classList, 'No debe ser vertical por defecto').not.toContain('ddr-tabs--vertical');
      expect(query('.ddr-tabs__titles')!.classList, 'Los títulos no van en columna por defecto').not.toContain('flex-column');

      host.vertical.set(true);
      fixture.detectChanges();

      expect(root.classList, 'Debe tener la clase vertical').toContain('ddr-tabs--vertical');
      expect(root.classList, 'Títulos y contenido deben ir en fila').toContain('d-flex');
      expect(query('.ddr-tabs__titles')!.classList, 'Los títulos deben ir en columna').toContain('flex-column');
      expect(query('.ddr-tabs__content')!.classList, 'El contenido debe ocupar el resto').toContain('flex-grow-1');
    });

    it('should render the counter only when the tab item defines it', () => {
      expect(query('.ddr-tabs__counter'), 'Sin counter no se pinta').toBeNull();

      host.counter.set(5);
      fixture.detectChanges();
      const counters = fixture.nativeElement.querySelectorAll('.ddr-tabs__counter');
      expect(counters.length, 'Solo la segunda pestaña tiene counter').toBe(1);
      expect(titles()[1].nativeElement.contains(counters[0]), 'El counter debe ir en la segunda pestaña').toBe(true);
      expect(counters[0].textContent.trim(), 'Debe pintar el valor').toBe('5');
      expect(counters[0].classList, 'Debe usar el badge de Bootstrap').toContain('badge');

      host.counter.set(0);
      fixture.detectChanges();
      expect(query('.ddr-tabs__counter')?.textContent?.trim(), 'El 0 también se pinta').toBe('0');
    });

    it('should ignore an out of range index in openByIndex', () => {
      expect(() => tabs().openByIndex(10), 'No debe lanzar error').not.toThrow();
      expect(() => tabs().openByIndex(-1), 'No debe lanzar error con un índice negativo').not.toThrow();
      fixture.detectChanges();

      expect(host.events, 'No debe emitir changeTab').toEqual([0]);
      expect(tabs().tabsItems()[0].open(), 'La pestaña abierta debe seguir abierta').toBe(true);
    });
  });

  describe('edge cases', () => {
    it('should render nothing and not emit when there are no tab items', async () => {
      await TestBed.configureTestingModule({ imports: [EmptyTabsHostComponent] }).compileComponents();
      const fixture = TestBed.createComponent(EmptyTabsHostComponent);
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ddr-tabs'), 'Debe pintar el contenedor').not.toBeNull();
      expect(fixture.nativeElement.querySelectorAll('.ddr-tabs__title').length, 'No debe haber títulos').toBe(0);
      expect(fixture.nativeElement.querySelector('.ddr-tabs__content'), 'No debe haber contenido').toBeNull();
      expect(fixture.componentInstance.events, 'No debe emitir changeTab').toEqual([]);
    });

    it('should not render the content container when the tab item has no template', async () => {
      await TestBed.configureTestingModule({ imports: [NoTemplateTabsHostComponent] }).compileComponents();
      const fixture = TestBed.createComponent(NoTemplateTabsHostComponent);
      fixture.detectChanges();

      expect(
        fixture.nativeElement.querySelector('.ddr-tabs__title--selected')?.textContent.trim(),
        'La pestaña debe quedar seleccionada',
      ).toBe('Sin contenido');
      expect(fixture.nativeElement.querySelector('.ddr-tabs__content'), 'No debe pintar el contenedor').toBeNull();
    });
  });
});
