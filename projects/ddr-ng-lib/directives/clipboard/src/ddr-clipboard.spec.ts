import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expect, describe, it, beforeEach, afterEach, vi } from 'vitest';
import { DdrClipboardDirective } from './ddr-clipboard.directive';

@Component({
    imports: [DdrClipboardDirective],
    template: `
        <button class="simple" ddrClipboard [clipboard]="text()">Copiar</button>
        <div class="with-trigger" ddrClipboard [clipboard]="text()" clipboardTrigger=".trigger">
            <span class="other">Otro</span>
            <button class="trigger">Copiar</button>
        </div>
    `
})
class ClipboardHostComponent {
    readonly text = signal<string>('Texto a copiar');
}

describe('DdrClipboardDirective', () => {
    let fixture: ComponentFixture<ClipboardHostComponent>;
    let host: ClipboardHostComponent;
    let writeText: ReturnType<typeof vi.fn>;

    const click = (selector: string) => (fixture.nativeElement.querySelector(selector) as HTMLElement).click();

    beforeEach(async () => {
        writeText = vi.fn().mockResolvedValue(undefined);
        vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });

        await TestBed.configureTestingModule({ imports: [ClipboardHostComponent] }).compileComponents();
        fixture = TestBed.createComponent(ClipboardHostComponent);
        host = fixture.componentInstance;
        fixture.detectChanges();
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('should copy the text when clicking the element', () => {
        click('.simple');

        expect(writeText, 'Debe copiarse el texto del input clipboard').toHaveBeenCalledWith('Texto a copiar');
    });

    it('should copy the current value of the clipboard input', () => {
        host.text.set('Nuevo texto');
        fixture.detectChanges();

        click('.simple');

        expect(writeText, 'Debe copiarse el valor actualizado').toHaveBeenCalledWith('Nuevo texto');
    });

    it('should only copy when clicking the clipboardTrigger element', () => {
        click('.with-trigger .other');
        expect(writeText, 'No debe copiarse al hacer click fuera del trigger').not.toHaveBeenCalled();

        click('.with-trigger .trigger');
        expect(writeText, 'Debe copiarse al hacer click en el trigger').toHaveBeenCalledWith('Texto a copiar');
    });

    it('should remove the listener when destroyed', () => {
        const button = fixture.nativeElement.querySelector('.simple') as HTMLElement;
        fixture.destroy();

        button.click();

        expect(writeText, 'No debe copiarse tras destruir la directiva').not.toHaveBeenCalled();
    });
});
