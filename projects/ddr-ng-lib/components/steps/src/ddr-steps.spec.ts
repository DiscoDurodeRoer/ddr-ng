import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { form, FormField } from '@angular/forms/signals';
import { expect, describe, it, beforeEach } from 'vitest';
import { DdrButton } from 'ddr-ng/models';
import { DdrSize } from 'ddr-ng/types';
import { DdrStepsComponent } from './ddr-steps.component';
import { DdrStepComponent } from './components/ddr-step/ddr-step.component';

@Component({
  imports: [DdrStepsComponent, DdrStepComponent],
  template: `
    <ddr-steps
      [(value)]="value"
      [openAll]="openAll()"
      [vertical]="vertical()"
      [canJumpStep]="canJumpStep()"
      [showButtons]="showButtons()"
      [validateIcon]="validateIcon()"
      [labelNext]="labelNext()"
      [labelPrevious]="labelPrevious()"
      [sizeButtons]="sizeButtons()"
      [submitButton]="submitButton()"
      (changeStep)="changes.push($event)"
      (lastStep)="lastStepCount = lastStepCount + 1">
      <ddr-step titleStep="Datos" [canGoNext]="canGoNext1()">
        <ng-template #stepContent><p class="content-1">Contenido 1</p></ng-template>
      </ddr-step>
      <ddr-step titleStep="Dirección" [canGoNext]="canGoNext2()">
        <ng-template #stepContent><p class="content-2">Contenido 2</p></ng-template>
      </ddr-step>
      <ddr-step titleStep="Confirmar">
        <ng-template #stepContent><p class="content-3">Contenido 3</p></ng-template>
      </ddr-step>
    </ddr-steps>
  `,
})
class StepsHostComponent {
  readonly value = signal<number>(1);
  readonly openAll = signal<boolean>(false);
  readonly vertical = signal<boolean>(false);
  readonly canJumpStep = signal<boolean>(false);
  readonly showButtons = signal<boolean>(true);
  readonly validateIcon = signal<boolean>(false);
  readonly labelNext = signal<string | undefined>(undefined);
  readonly labelPrevious = signal<string | undefined>(undefined);
  readonly sizeButtons = signal<DdrSize>('small');
  readonly submitButton = signal<DdrButton | undefined>(undefined);
  readonly canGoNext1 = signal<boolean>(true);
  readonly canGoNext2 = signal<boolean>(true);
  readonly changes: number[] = [];
  lastStepCount = 0;
}

@Component({
  imports: [DdrStepsComponent, DdrStepComponent, FormField],
  template: `
    <ddr-steps [formField]="stepsForm.step" [canJumpStep]="true">
      <ddr-step titleStep="Uno" [canGoNext]="true">
        <ng-template #stepContent><p class="content-1">Contenido 1</p></ng-template>
      </ddr-step>
      <ddr-step titleStep="Dos">
        <ng-template #stepContent><p class="content-2">Contenido 2</p></ng-template>
      </ddr-step>
    </ddr-steps>
  `,
})
class StepsSignalFormHostComponent {
  readonly model = signal<{ step: number }>({ step: 1 });
  readonly stepsForm = form(this.model);
}

describe('DdrStepsComponent', () => {
  let fixture: ComponentFixture<StepsHostComponent>;
  let host: StepsHostComponent;

  const steps = (): DdrStepsComponent =>
    fixture.debugElement.query(By.directive(DdrStepsComponent)).componentInstance;
  const query = (selector: string): HTMLElement | null => fixture.nativeElement.querySelector(selector);
  const queryAll = (selector: string): HTMLElement[] =>
    Array.from(fixture.nativeElement.querySelectorAll(selector));
  const headers = () => fixture.debugElement.queryAll(By.css('.ddr-steps__horizontal__info-step'));
  const verticalHeaders = () => fixture.debugElement.queryAll(By.css('.ddr-steps__vertical__info-step'));
  const buttons = (): HTMLButtonElement[] =>
    Array.from(fixture.nativeElement.querySelectorAll('.ddr-steps__template ddr-button button'));
  const buttonByText = (text: string): HTMLButtonElement | undefined =>
    buttons().find((b) => b.textContent?.trim() == text);
  const click = (element: HTMLElement | undefined) => {
    element?.click();
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepsHostComponent, StepsSignalFormHostComponent],
      providers: [provideHttpClient(withXhr())],
    }).compileComponents();

    fixture = TestBed.createComponent(StepsHostComponent);
    host = fixture.componentInstance;
  });

  describe('render', () => {
    it('should create and render a horizontal header per step', () => {
      fixture.detectChanges();

      expect(steps()).toBeTruthy();
      expect(steps().stepsLength(), 'Debe detectar los 3 pasos').toBe(3);
      expect(
        queryAll('.ddr-steps__horizontal__info-step__number-step span').map((s) => s.textContent?.trim()),
        'Debe numerar los pasos',
      ).toEqual(['1', '2', '3']);
      expect(
        queryAll('.ddr-steps__horizontal__info-step__title-step span').map((s) => s.textContent?.trim()),
        'Debe pintar los títulos',
      ).toEqual(['Datos', 'Dirección', 'Confirmar']);
      expect(queryAll('.ddr-steps__horizontal__line').length, 'Debe haber una línea entre pasos').toBe(2);
      expect(query('.ddr-steps__vertical__info-step'), 'No debe pintar la versión vertical').toBeNull();
    });

    it('should set first and last flags on the steps', () => {
      fixture.detectChanges();
      const items = steps().steps();

      expect(items.map((s) => s.step()), 'Debe asignar el número de paso').toEqual([1, 2, 3]);
      expect(items.map((s) => s.firstStep()), 'Solo el primero es firstStep').toEqual([true, false, false]);
      expect(items.map((s) => s.lastStep()), 'Solo el último es lastStep').toEqual([false, false, true]);
    });

    it('should open only the first step by default', () => {
      fixture.detectChanges();

      expect(steps().steps().map((s) => s.open()), 'Solo el primer paso debe estar abierto').toEqual([
        true,
        false,
        false,
      ]);
      expect(query('.ddr-steps__template__content .content-1'), 'Debe pintar el contenido del paso 1').not.toBeNull();
      expect(query('.content-2'), 'No debe pintar el contenido del paso 2').toBeNull();
      expect(
        queryAll('.ddr-steps__horizontal__info-step__number-step--open').length,
        'Solo un número debe estar marcado como abierto',
      ).toBe(1);
    });

    it('should open the step given by the initial value', () => {
      host.value.set(2);
      fixture.detectChanges();

      expect(steps().steps().map((s) => s.open()), 'Solo el paso 2 debe estar abierto').toEqual([false, true, false]);
      expect(query('.content-2'), 'Debe pintar el contenido del paso 2').not.toBeNull();
    });
  });

  describe('buttons', () => {
    it('should show only the next button on the first step with default label', () => {
      fixture.detectChanges();

      expect(buttons().map((b) => b.textContent?.trim()), 'Solo debe mostrar el botón siguiente').toEqual(['next']);
    });

    it('should disable the next button when the step cannot go next', () => {
      host.canGoNext1.set(false);
      fixture.detectChanges();

      expect(buttonByText('next')?.disabled, 'El botón siguiente debe estar deshabilitado').toBe(true);

      click(buttonByText('next'));
      expect(host.value(), 'No debe avanzar de paso').toBe(1);
      expect(host.changes, 'No debe emitir changeStep').toEqual([]);
    });

    it('should go to the next step and emit changeStep', () => {
      fixture.detectChanges();

      click(buttonByText('next'));

      expect(host.value(), 'El value del host debe actualizarse (two-way)').toBe(2);
      expect(host.changes, 'Debe emitir changeStep con 2').toEqual([2]);
      expect(host.lastStepCount, 'No debe emitir lastStep').toBe(0);
      expect(query('.content-2'), 'Debe pintar el contenido del paso 2').not.toBeNull();
      expect(query('.content-1'), 'No debe pintar el contenido del paso 1').toBeNull();
      expect(buttons().map((b) => b.textContent?.trim()), 'Debe mostrar anterior y siguiente').toEqual([
        'previous',
        'next',
      ]);
    });

    it('should emit lastStep when reaching the last step', () => {
      fixture.detectChanges();

      click(buttonByText('next'));
      click(buttonByText('next'));

      expect(host.value()).toBe(3);
      expect(host.changes).toEqual([2, 3]);
      expect(host.lastStepCount, 'Debe emitir lastStep una vez').toBe(1);
      expect(buttons().map((b) => b.textContent?.trim()), 'En el último paso solo hay botón anterior').toEqual([
        'previous',
      ]);
    });

    it('should go to the previous step and emit changeStep', () => {
      host.value.set(3);
      fixture.detectChanges();

      click(buttonByText('previous'));

      expect(host.value(), 'Debe retroceder al paso 2').toBe(2);
      expect(host.changes, 'Debe emitir changeStep con 2').toEqual([2]);
      expect(host.lastStepCount, 'No debe emitir lastStep').toBe(0);
      expect(query('.content-2')).not.toBeNull();
    });

    it('should use custom labels for previous and next', () => {
      host.labelNext.set('Siguiente');
      host.labelPrevious.set('Anterior');
      host.value.set(2);
      fixture.detectChanges();

      expect(buttons().map((b) => b.textContent?.trim()), 'Debe usar las etiquetas personalizadas').toEqual([
        'Anterior',
        'Siguiente',
      ]);
    });

    it('should apply sizeButtons to the buttons', () => {
      host.sizeButtons.set('large');
      fixture.detectChanges();

      expect(buttonByText('next')?.classList, 'El botón debe tener el tamaño large').toContain('btn-ddr--large');
    });

    it('should render the submit button on the last step when submitButton is given', () => {
      host.submitButton.set({ text: 'Enviar', icon: 'bi bi-send' });
      fixture.detectChanges();
      expect(buttonByText('Enviar'), 'No debe mostrar submit fuera del último paso').toBeUndefined();

      host.value.set(3);
      fixture.detectChanges();

      const submit = buttonByText('Enviar');
      expect(submit, 'Debe mostrar el botón submit').toBeDefined();
      expect(submit?.type, 'Debe ser de tipo submit').toBe('submit');
      expect(submit?.querySelector('i.bi-send'), 'Debe pintar el icono del submit').not.toBeNull();
      expect(submit?.disabled, 'No debe estar deshabilitado').toBe(false);
    });

    it('should use the default submit label and disabled state', () => {
      host.submitButton.set({ disabled: true });
      host.value.set(3);
      fixture.detectChanges();

      const submit = buttonByText('submit');
      expect(submit, 'Debe usar la etiqueta por defecto').toBeDefined();
      expect(submit?.disabled, 'Debe estar deshabilitado').toBe(true);
    });

    it('should hide all buttons when showButtons is false', () => {
      host.showButtons.set(false);
      host.submitButton.set({ text: 'Enviar' });
      fixture.detectChanges();

      expect(buttons().length, 'No debe haber botones').toBe(0);
    });
  });

  describe('jump between steps', () => {
    it('should not jump when canJumpStep is false and buttons are shown', () => {
      fixture.detectChanges();

      expect(headers()[0].nativeElement.classList, 'Debe tener cursor por defecto').toContain('cursor-default');

      headers()[2].triggerEventHandler('click');
      fixture.detectChanges();

      expect(host.value(), 'No debe saltar de paso').toBe(1);
      expect(host.changes, 'No debe emitir changeStep').toEqual([]);
    });

    it('should jump to a step when canJumpStep is true', () => {
      host.canJumpStep.set(true);
      fixture.detectChanges();

      expect(headers()[0].nativeElement.classList, 'Debe tener la clase hover').toContain(
        'ddr-steps__horizontal__info-step--hover',
      );

      headers()[2].triggerEventHandler('click');
      fixture.detectChanges();

      expect(host.value(), 'Debe saltar al paso 3').toBe(3);
      expect(host.changes, 'Debe emitir changeStep con 3').toEqual([3]);
      expect(host.lastStepCount, 'Debe emitir lastStep').toBe(1);
      expect(steps().steps().map((s) => s.open()), 'Solo el paso 3 debe estar abierto').toEqual([false, false, true]);
    });

    it('should allow jumping when showButtons is false', () => {
      host.showButtons.set(false);
      fixture.detectChanges();

      expect(steps().canJump(), 'Debe poder saltar sin botones').toBe(true);

      headers()[1].triggerEventHandler('click');
      fixture.detectChanges();

      expect(host.value()).toBe(2);
    });

    it('should not emit when clicking the current step', () => {
      host.canJumpStep.set(true);
      fixture.detectChanges();

      headers()[0].triggerEventHandler('click');
      fixture.detectChanges();

      expect(host.changes, 'No debe emitir changeStep').toEqual([]);
    });
  });

  describe('validateIcon', () => {
    it('should show a check icon instead of the number for steps that can go next', () => {
      host.validateIcon.set(true);
      host.canGoNext2.set(false);
      fixture.detectChanges();

      const numbers = queryAll('.ddr-steps__horizontal__info-step__number-step');
      expect(numbers[0].querySelector('i.bi-check'), 'El paso 1 debe mostrar el check').not.toBeNull();
      expect(numbers[1].querySelector('i.bi-check'), 'El paso 2 no debe mostrar el check').toBeNull();
      expect(numbers[1].textContent?.trim(), 'El paso 2 debe mostrar su número').toBe('2');
      expect(numbers[2].textContent?.trim(), 'El paso 3 debe mostrar su número').toBe('3');
    });

    it('should show numbers when validateIcon is false', () => {
      fixture.detectChanges();

      expect(query('.ddr-steps__horizontal__info-step__number-step i.bi-check'), 'No debe haber checks').toBeNull();
    });
  });

  describe('vertical', () => {
    it('should render the vertical layout', () => {
      host.vertical.set(true);
      fixture.detectChanges();

      expect(query('.ddr-steps__horizontal'), 'No debe pintar la versión horizontal').toBeNull();
      expect(verticalHeaders().length, 'Debe pintar un header vertical por paso').toBe(3);
      expect(
        queryAll('.ddr-steps__vertical__info-step__title-step span').map((s) => s.textContent?.trim()),
      ).toEqual(['Datos', 'Dirección', 'Confirmar']);
      const templates = queryAll('.ddr-steps__template');
      expect(
        templates.map((t) => t.classList.contains('ddr-steps__template--line')),
        'Todos menos el último tienen línea',
      ).toEqual([true, true, false]);
      expect(query('.ddr-steps__template__content .content-1'), 'Debe pintar el paso 1').not.toBeNull();
    });

    it('should navigate with the buttons in vertical mode', () => {
      host.vertical.set(true);
      fixture.detectChanges();

      click(buttonByText('next'));

      expect(host.value()).toBe(2);
      expect(query('.content-2'), 'Debe pintar el paso 2').not.toBeNull();
      expect(query('.content-1'), 'No debe pintar el paso 1').toBeNull();
    });

    it('should open all steps and disable jumping when openAll and vertical are true', () => {
      host.vertical.set(true);
      host.openAll.set(true);
      host.canJumpStep.set(true);
      fixture.detectChanges();

      expect(steps().steps().map((s) => s.open()), 'Todos los pasos deben estar abiertos').toEqual([true, true, true]);
      expect(query('.content-1')).not.toBeNull();
      expect(query('.content-2')).not.toBeNull();
      expect(query('.content-3')).not.toBeNull();
      expect(buttons().length, 'No debe haber botones de navegación').toBe(0);
      expect(steps().canJump(), 'No debe poder saltar').toBe(false);

      verticalHeaders()[2].triggerEventHandler('click');
      fixture.detectChanges();
      expect(host.changes, 'No debe emitir changeStep').toEqual([]);
    });

    it('should keep validated steps opened when jumping in vertical mode', () => {
      host.vertical.set(true);
      host.canJumpStep.set(true);
      fixture.detectChanges();

      verticalHeaders()[1].triggerEventHandler('click');
      fixture.detectChanges();

      expect(steps().steps()[0].open(), 'El paso 1 validado debe seguir abierto').toBe(true);
      expect(steps().steps()[1].open(), 'El paso 2 debe estar abierto').toBe(true);
      expect(steps().steps()[2].open(), 'El paso 3 debe seguir cerrado').toBe(false);
      expect(query('.content-1'), 'Debe pintar el paso 1').not.toBeNull();
      expect(query('.content-2'), 'Debe pintar el paso 2').not.toBeNull();
      expect(host.value(), 'El value debe ser 2').toBe(2);
      expect(host.changes, 'Debe emitir changeStep con 2').toEqual([2]);

      verticalHeaders()[2].triggerEventHandler('click');
      fixture.detectChanges();

      expect(steps().steps().map((s) => s.open()), 'Los pasos validados deben seguir abiertos').toEqual([
        true,
        true,
        true,
      ]);
    });

    it('should close the current step when jumping in vertical mode if it is not validated', () => {
      host.vertical.set(true);
      host.canJumpStep.set(true);
      host.canGoNext1.set(false);
      fixture.detectChanges();

      verticalHeaders()[1].triggerEventHandler('click');
      fixture.detectChanges();

      expect(steps().steps().map((s) => s.open()), 'Solo el paso 2 debe estar abierto').toEqual([false, true, false]);
      expect(query('.content-1'), 'No debe pintar el paso 1').toBeNull();
    });

    it('should open only the current step when value changes from outside after a vertical jump', () => {
      host.vertical.set(true);
      host.canJumpStep.set(true);
      fixture.detectChanges();

      verticalHeaders()[1].triggerEventHandler('click');
      fixture.detectChanges();
      expect(steps().steps().map((s) => s.open())).toEqual([true, true, false]);

      host.value.set(3);
      fixture.detectChanges();

      expect(steps().steps().map((s) => s.open()), 'Solo el paso 3 debe estar abierto').toEqual([false, false, true]);
    });
  });

  describe('model', () => {
    it('should open the step when value is set from outside', () => {
      fixture.detectChanges();

      host.value.set(3);
      fixture.detectChanges();

      expect(steps().value(), 'El model value debe actualizarse').toBe(3);
      expect(steps().steps().map((s) => s.open())).toEqual([false, false, true]);
      expect(query('.content-3'), 'Debe pintar el paso 3').not.toBeNull();
    });
  });

  describe('signal forms', () => {
    it('should sync the value with a signal form field', () => {
      const formFixture = TestBed.createComponent(StepsSignalFormHostComponent);
      formFixture.detectChanges();
      const formHost = formFixture.componentInstance;
      const stepsCmp: DdrStepsComponent = formFixture.debugElement.query(
        By.directive(DdrStepsComponent),
      ).componentInstance;

      expect(stepsCmp.value(), 'Debe recibir el valor del formulario').toBe(1);

      formFixture.debugElement
        .queryAll(By.css('.ddr-steps__horizontal__info-step'))[1]
        .triggerEventHandler('click');
      formFixture.detectChanges();
      expect(formHost.model().step, 'El formulario debe recibir el nuevo paso').toBe(2);

      formHost.stepsForm.step().value.set(1);
      formFixture.detectChanges();
      expect(stepsCmp.value(), 'El componente debe recibir el valor del formulario').toBe(1);
      expect(formFixture.nativeElement.querySelector('.content-1'), 'Debe pintar el paso 1').not.toBeNull();
    });
  });
});
