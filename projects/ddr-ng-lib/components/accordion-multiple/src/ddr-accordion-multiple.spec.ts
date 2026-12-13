import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, vi, beforeEach, afterEach } from 'vitest';
import { DdrAccordionComponent } from 'ddr-ng/components/accordion';
import { DdrAccordionMultipleComponent } from './ddr-accordion-multiple.component';

@Component({
  imports: [DdrAccordionMultipleComponent, DdrAccordionComponent],
  template: `
    <ddr-accordion-multiple [allowMultiple]="allowMultiple()">
      @for (title of titles(); track title) {
        <ddr-accordion [titleAccordion]="title">
          <div content-accordion>Contenido {{ title }}</div>
        </ddr-accordion>
      }
    </ddr-accordion-multiple>
  `,
})
class AccordionMultipleHostComponent {
  readonly allowMultiple = signal<boolean>(false);
  readonly titles = signal<string[]>(['Uno', 'Dos', 'Tres']);
}

describe('DdrAccordionMultipleComponent', () => {
  let fixture: ComponentFixture<AccordionMultipleHostComponent>;
  let host: AccordionMultipleHostComponent;

  const accordions = (): DdrAccordionComponent[] =>
    fixture.debugElement.queryAll(By.directive(DdrAccordionComponent)).map((d) => d.componentInstance);
  const clickTitle = (index: number) => {
    fixture.debugElement.queryAll(By.css('.ddr-accordion__title'))[index].triggerEventHandler('click');
    fixture.detectChanges();
  };
  const opened = (): boolean[] => accordions().map((a) => a.openAccordion());

  beforeEach(async () => {
    vi.useFakeTimers();
    await TestBed.configureTestingModule({
      imports: [AccordionMultipleHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AccordionMultipleHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should render the container with the projected accordions', () => {
    expect(fixture.nativeElement.querySelector('.ddr-accordion-multiple'), 'Debe pintarse el contenedor').not.toBeNull();
    expect(accordions().length, 'Debe haber tres acordeones').toBe(3);
    expect(fixture.debugElement.query(By.directive(DdrAccordionMultipleComponent)).componentInstance.accordions().length,
      'Debe detectar los acordeones proyectados').toBe(3);
  });

  it('should close the other accordions when one is opened', () => {
    clickTitle(0);
    expect(opened(), 'Solo el primero abierto').toEqual([true, false, false]);

    clickTitle(1);
    expect(accordions()[0].state(), 'El primero debe empezar a cerrarse').toBe('close');
    vi.advanceTimersByTime(400);
    fixture.detectChanges();

    expect(opened(), 'Solo el segundo abierto').toEqual([false, true, false]);
  });

  it('should allow several opened accordions with allowMultiple', () => {
    host.allowMultiple.set(true);
    fixture.detectChanges();

    clickTitle(0);
    clickTitle(2);
    vi.advanceTimersByTime(400);
    fixture.detectChanges();

    expect(opened(), 'Deben quedar abiertos ambos').toEqual([true, false, true]);
  });

  it('should keep working with accordions added later', () => {
    host.titles.set(['Uno', 'Dos', 'Tres', 'Cuatro']);
    fixture.detectChanges();

    clickTitle(3);
    clickTitle(0);
    vi.advanceTimersByTime(400);
    fixture.detectChanges();

    expect(opened(), 'Solo el primero abierto').toEqual([true, false, false, false]);
  });
});
