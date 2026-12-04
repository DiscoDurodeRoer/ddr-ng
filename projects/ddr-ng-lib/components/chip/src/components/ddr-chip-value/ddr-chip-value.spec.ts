import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrChipValueComponent } from './ddr-chip-value.component';

describe('DdrChipValueComponent', () => {
  let fixture: ComponentFixture<DdrChipValueComponent>;
  let component: DdrChipValueComponent;

  const getChip = (): HTMLElement => fixture.nativeElement.querySelector('.ddr-chip-value');
  const getIcon = (): HTMLElement | null => fixture.nativeElement.querySelector('.ddr-chip-value__icon');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DdrChipValueComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DdrChipValueComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('value', 'Angular');
  });

  it('should render the value', () => {
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.ddr-chip-value__value').textContent.trim(), 'Debe pintarse el valor').toBe('Angular');
  });

  it('should render the delete icon by default', () => {
    fixture.detectChanges();

    expect(getIcon(), 'Debe pintarse el icono de borrar').not.toBeNull();
    expect(getChip().classList, 'Debe tener la clase can-delete').toContain('ddr-chip-value--can-delete');
  });

  it('should not render the delete icon when canDelete is false', () => {
    fixture.componentRef.setInput('canDelete', false);
    fixture.detectChanges();

    expect(getIcon(), 'No debe pintarse el icono de borrar').toBeNull();
    expect(getChip().classList, 'No debe tener la clase can-delete').not.toContain('ddr-chip-value--can-delete');
  });

  it('should emit clickValue and stop propagation when the chip is clicked', () => {
    fixture.detectChanges();
    vi.spyOn(component.clickValue, 'emit');
    const event = new MouseEvent('click', { bubbles: true });
    const stopPropagation = vi.spyOn(event, 'stopPropagation');

    fixture.debugElement.query(By.css('.ddr-chip-value')).triggerEventHandler('click', event);

    expect(component.clickValue.emit, 'El evento clickValue debe lanzarse con el valor').toHaveBeenCalledWith('Angular');
    expect(stopPropagation, 'Debe detenerse la propagación del click').toHaveBeenCalled();
  });

  it('should emit delete when the icon is clicked', () => {
    fixture.detectChanges();
    vi.spyOn(component.delete, 'emit');

    fixture.debugElement.query(By.css('.ddr-chip-value__icon')).triggerEventHandler('click', new MouseEvent('click'));

    expect(component.delete.emit, 'El evento delete debe lanzarse con el valor').toHaveBeenCalledWith('Angular');
  });

  it('should not emit delete when canDelete is false', () => {
    fixture.componentRef.setInput('canDelete', false);
    fixture.detectChanges();
    vi.spyOn(component.delete, 'emit');

    component.onDelete();

    expect(component.delete.emit, 'El evento delete no debe lanzarse').not.toHaveBeenCalled();
  });

  it('should not emit clickValue when the delete icon is clicked', () => {
    fixture.detectChanges();
    vi.spyOn(component.clickValue, 'emit');
    vi.spyOn(component.delete, 'emit');

    getIcon()!.click();

    expect(component.delete.emit, 'El evento delete debe lanzarse').toHaveBeenCalledWith('Angular');
    expect(component.clickValue.emit, 'El evento clickValue no debe lanzarse al borrar').not.toHaveBeenCalled();
  });
});
