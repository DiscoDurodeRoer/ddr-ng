import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, beforeEach, afterEach, vi } from 'vitest';
import { DdrFileHandle } from 'ddr-ng/models';
import { DdrDragDropDirective } from './ddr-drag-drop.directive';

@Component({
    imports: [DdrDragDropDirective],
    template: `<div class="zone" ddrDragDrop [dragDropEnabled]="enabled()" (dragDropFiles)="files.push($event)"></div>`
})
class DragDropHostComponent {
    readonly enabled = signal<boolean>(true);
    files: DdrFileHandle[][] = [];
}

describe('DdrDragDropDirective', () => {
    let fixture: ComponentFixture<DragDropHostComponent>;
    let host: DragDropHostComponent;
    let directive: DdrDragDropDirective;

    const zone = () => fixture.nativeElement.querySelector('.zone') as HTMLElement;
    const dragEvent = (files: File[] = []) => ({
        preventDefault: vi.fn(),
        stopPropagation: vi.fn(),
        dataTransfer: { files } as unknown as DataTransfer,
    }) as unknown as DragEvent;

    beforeEach(async () => {
        // jsdom no implementa URL.createObjectURL
        vi.stubGlobal('URL', Object.assign(URL, { createObjectURL: vi.fn(() => 'blob:fake') }));

        await TestBed.configureTestingModule({ imports: [DragDropHostComponent] }).compileComponents();
        fixture = TestBed.createComponent(DragDropHostComponent);
        host = fixture.componentInstance;
        fixture.detectChanges();
        directive = fixture.debugElement.query(By.directive(DdrDragDropDirective)).injector.get(DdrDragDropDirective);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('should highlight the zone on dragover and remove it on dragleave', () => {
        const event = dragEvent();
        directive.onDragOver(event);

        expect(event.preventDefault, 'Debe evitarse el comportamiento por defecto').toHaveBeenCalled();
        expect(zone().classList.contains('drag-and-drop-border'), 'Debe resaltarse la zona').toBe(true);

        directive.onDragLeave(dragEvent());
        expect(zone().classList.contains('drag-and-drop-border'), 'Debe quitarse el resaltado').toBe(false);
    });

    it('should emit the dropped files with their url', () => {
        const file1 = new File(['a'], 'a.txt');
        const file2 = new File(['b'], 'b.txt');

        directive.onDrop(dragEvent([file1, file2]));

        expect(host.files.length, 'Debe emitirse una vez').toBe(1);
        expect(host.files[0].map(f => f.file), 'Deben emitirse los ficheros soltados').toEqual([file1, file2]);
        expect(host.files[0][0].url, 'Cada fichero debe llevar su url').toBeTruthy();
        expect(zone().classList.contains('drag-and-drop-border'), 'Debe quitarse el resaltado al soltar').toBe(false);
    });

    it('should not emit when no files are dropped', () => {
        directive.onDrop(dragEvent([]));

        expect(host.files.length, 'No debe emitirse sin ficheros').toBe(0);
    });

    it('should do nothing when dragDropEnabled is false', () => {
        host.enabled.set(false);
        fixture.detectChanges();

        directive.onDragOver(dragEvent());
        directive.onDrop(dragEvent([new File(['a'], 'a.txt')]));

        expect(zone().classList.contains('drag-and-drop-border'), 'No debe resaltarse si está deshabilitado').toBe(false);
        expect(host.files.length, 'No debe emitirse si está deshabilitado').toBe(0);
    });
});
