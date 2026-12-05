import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DdrFileHandle } from 'ddr-ng/models';
import { DdrInputFileComponent } from './ddr-input-file.component';

@Component({
  imports: [DdrInputFileComponent],
  template: `
    <ddr-input-file
      [(value)]="value"
      [label]="label()"
      [multiple]="multiple()"
      [accept]="accept()"
      [disabled]="disabled()"
      (fileSelected)="single.push($event)"
      (filesSelected)="many.push($event)" />
  `
})
class InputFileHostComponent {
  value = signal<File[]>([]);
  readonly label = signal<string | undefined>('Fichero');
  readonly multiple = signal<boolean>(false);
  readonly accept = signal<string>('*');
  readonly disabled = signal<boolean>(false);
  single: DdrFileHandle[] = [];
  many: DdrFileHandle[][] = [];
}

describe('DdrInputFileComponent', () => {
  let fixture: ComponentFixture<InputFileHostComponent>;
  let host: InputFileHostComponent;

  const fileInput = () => fixture.nativeElement.querySelector('input[type="file"]') as HTMLInputElement;
  const textInput = () => fixture.nativeElement.querySelector('ddr-input-group input') as HTMLInputElement;
  const component = () => fixture.debugElement.query(By.directive(DdrInputFileComponent)).componentInstance as DdrInputFileComponent;
  const select = (files: File[]) => {
    component().onFileSelected({ target: { files } } as unknown as Event);
    fixture.detectChanges();
  };

  beforeEach(async () => {
    // jsdom no implementa URL.createObjectURL
    vi.stubGlobal('URL', Object.assign(URL, { createObjectURL: vi.fn(() => 'blob:fake') }));

    await TestBed.configureTestingModule({
      imports: [InputFileHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InputFileHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => vi.unstubAllGlobals());

  it('should render a hidden file input with accept and multiple', () => {
    expect(fileInput().classList.contains('d-none'), 'El input file debe estar oculto').toBe(true);
    expect(fileInput().getAttribute('accept'), 'accept por defecto').toBe('*');
    expect(fileInput().hasAttribute('multiple'), 'Sin multiple por defecto').toBe(false);

    host.accept.set('image/*');
    host.multiple.set(true);
    fixture.detectChanges();

    expect(fileInput().getAttribute('accept'), 'Debe aplicarse accept').toBe('image/*');
    expect(fileInput().hasAttribute('multiple'), 'Debe aplicarse multiple').toBe(true);
  });

  it('should show the label and a readonly text input', () => {
    expect(fixture.nativeElement.textContent, 'Debe mostrarse el label').toContain('Fichero');
    expect(textInput().readOnly, 'El texto debe ser de solo lectura').toBe(true);
  });

  it('should emit fileSelected and update the value with one file', () => {
    const file = new File(['a'], 'foto.png');

    select([file]);

    expect(host.value(), 'El model debe recibir el fichero').toEqual([file]);
    expect(host.single.length, 'Debe emitirse fileSelected').toBe(1);
    expect(host.single[0].file, 'Debe emitirse el fichero').toBe(file);
    expect(host.single[0].url, 'Debe emitirse la url').toBeTruthy();
    expect(host.many.length, 'No debe emitirse filesSelected').toBe(0);
    expect(textInput().value, 'Debe mostrarse el nombre del fichero').toBe('foto.png');
  });

  it('should emit filesSelected with all the files when multiple is true', () => {
    host.multiple.set(true);
    fixture.detectChanges();
    const files = [new File(['a'], 'a.txt'), new File(['b'], 'b.txt')];

    select(files);

    expect(host.value(), 'El model debe recibir todos los ficheros').toEqual(files);
    expect(host.many.length, 'Debe emitirse filesSelected').toBe(1);
    expect(host.many[0].map(f => f.file), 'Deben emitirse todos los ficheros').toEqual(files);
    expect(host.single.length, 'No debe emitirse fileSelected').toBe(0);
    expect(textInput().value, 'Deben mostrarse los nombres separados por comas').toBe('a.txt, b.txt');
  });

  it('should open the file selector when clicking the text input', () => {
    const click = vi.spyOn(fileInput(), 'click');

    textInput().click();

    expect(click, 'Debe abrirse el selector de ficheros').toHaveBeenCalled();
  });

  it('should disable the text input when disabled is true', () => {
    host.disabled.set(true);
    fixture.detectChanges();

    expect(textInput().disabled, 'El input debe estar deshabilitado').toBe(true);
  });
});
