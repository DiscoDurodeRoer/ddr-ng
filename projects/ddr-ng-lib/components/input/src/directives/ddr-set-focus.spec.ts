import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, vi, beforeEach, afterEach } from 'vitest';
import { DdrSetFocusDirective } from './ddr-set-focus.directive';

@Component({
  imports: [DdrSetFocusDirective],
  template: `<input class="host-input" ddrSetFocus [focus]="focus()" (focusLost)="onFocusLost()" />`,
})
class SetFocusHostComponent {
  readonly focus = signal<boolean>(false);
  focusLostCount = 0;

  onFocusLost() {
    this.focusLostCount++;
  }
}

describe('DdrSetFocusDirective', () => {
  let fixture: ComponentFixture<SetFocusHostComponent>;
  let host: SetFocusHostComponent;
  let input: HTMLInputElement;

  beforeEach(async () => {
    vi.useFakeTimers();
    await TestBed.configureTestingModule({
      imports: [SetFocusHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SetFocusHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    input = fixture.debugElement.query(By.css('.host-input')).nativeElement;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should be applied to the host element', () => {
    const directive = fixture.debugElement.query(By.directive(DdrSetFocusDirective));
    expect(directive, 'La directiva debe aplicarse sobre el input').not.toBeNull();
  });

  it('should not focus the element when focus is false', () => {
    vi.advanceTimersByTime(200);
    expect(document.activeElement, 'El input no debe tener el foco').not.toBe(input);
  });

  it('should focus the element after 100ms when focus is true', () => {
    host.focus.set(true);
    fixture.detectChanges();

    vi.advanceTimersByTime(50);
    expect(document.activeElement, 'El foco no debe aplicarse antes de 100ms').not.toBe(input);

    vi.advanceTimersByTime(60);
    expect(document.activeElement, 'El input debe tener el foco tras 100ms').toBe(input);
  });

  it('should emit focusLost on blur', () => {
    fixture.debugElement.query(By.css('.host-input')).triggerEventHandler('blur');
    expect(host.focusLostCount, 'El evento focusLost debe lanzarse una vez').toBe(1);
  });

  it('should emit focusLost when the focused element loses the focus', () => {
    host.focus.set(true);
    fixture.detectChanges();
    vi.advanceTimersByTime(100);
    expect(document.activeElement, 'El input debe tener el foco').toBe(input);

    input.blur();
    expect(host.focusLostCount, 'El evento focusLost debe lanzarse al perder el foco').toBe(1);
  });
});
