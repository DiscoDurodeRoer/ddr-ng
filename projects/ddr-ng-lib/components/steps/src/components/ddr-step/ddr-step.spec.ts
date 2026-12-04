import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, beforeEach } from 'vitest';
import { DdrStepComponent } from './ddr-step.component';

@Component({
  imports: [DdrStepComponent],
  template: `
    <ddr-step [titleStep]="title()" [canGoNext]="canGoNext()">
      <ng-template #stepContent><p class="step-content">Contenido</p></ng-template>
    </ddr-step>
  `,
})
class StepHostComponent {
  readonly title = signal<string>('Paso');
  readonly canGoNext = signal<boolean>(false);
}

describe('DdrStepComponent', () => {
  let fixture: ComponentFixture<StepHostComponent>;
  let host: StepHostComponent;

  const step = (): DdrStepComponent => fixture.debugElement.query(By.directive(DdrStepComponent)).componentInstance;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StepHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create with default values', () => {
    expect(step()).toBeTruthy();
    expect(step().titleStep(), 'Debe recibir el título').toBe('Paso');
    expect(step().canGoNext(), 'canGoNext debe ser false por defecto').toBe(false);
    expect(step().step(), 'step debe ser 1 por defecto').toBe(1);
    expect(step().open(), 'Debe estar cerrado por defecto').toBe(false);
    expect(step().firstStep(), 'firstStep debe ser false por defecto').toBe(false);
    expect(step().lastStep(), 'lastStep debe ser false por defecto').toBe(false);
  });

  it('should update its inputs', () => {
    host.title.set('Otro paso');
    host.canGoNext.set(true);
    fixture.detectChanges();

    expect(step().titleStep(), 'Debe actualizar el título').toBe('Otro paso');
    expect(step().canGoNext(), 'Debe actualizar canGoNext').toBe(true);
  });

  it('should capture the stepContent template', () => {
    expect(step().stepContentTemplate(), 'Debe capturar el ng-template #stepContent').toBeTruthy();
  });

  it('should not render the template content by itself', () => {
    expect(
      fixture.nativeElement.querySelector('.step-content'),
      'El contenido solo se pinta desde ddr-steps',
    ).toBeNull();
  });
});
