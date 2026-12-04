import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, beforeEach } from 'vitest';
import { DdrTabItemComponent } from './ddr-tab-item.component';

@Component({
  imports: [DdrTabItemComponent],
  template: `
    <ddr-tab-item [titleTab]="title()" [icon]="icon()">
      <ng-template #tabContent><p class="tab-content">Contenido</p></ng-template>
    </ddr-tab-item>
  `,
})
class TabItemHostComponent {
  readonly title = signal<string>('Pestaña');
  readonly icon = signal<string | undefined>(undefined);
}

describe('DdrTabItemComponent', () => {
  let fixture: ComponentFixture<TabItemHostComponent>;
  let host: TabItemHostComponent;

  const tabItem = (): DdrTabItemComponent =>
    fixture.debugElement.query(By.directive(DdrTabItemComponent)).componentInstance;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabItemHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TabItemHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create with default values', () => {
    expect(tabItem()).toBeTruthy();
    expect(tabItem().titleTab(), 'Debe recibir el título').toBe('Pestaña');
    expect(tabItem().icon(), 'El icono debe ser undefined por defecto').toBeUndefined();
    expect(tabItem().open(), 'Debe estar cerrada por defecto').toBe(false);
  });

  it('should update its inputs', () => {
    host.title.set('Otra');
    host.icon.set('bi bi-gear');
    fixture.detectChanges();

    expect(tabItem().titleTab(), 'Debe actualizar el título').toBe('Otra');
    expect(tabItem().icon(), 'Debe actualizar el icono').toBe('bi bi-gear');
  });

  it('should capture the tabContent template', () => {
    expect(tabItem().tabContentTemplate(), 'Debe capturar el ng-template #tabContent').toBeTruthy();
  });

  it('should not render the template content by itself', () => {
    expect(
      fixture.nativeElement.querySelector('.tab-content'),
      'El contenido solo se pinta desde ddr-tabs',
    ).toBeNull();
  });
});
