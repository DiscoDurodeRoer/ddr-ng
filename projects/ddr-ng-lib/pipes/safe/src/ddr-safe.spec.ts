import { TestBed } from '@angular/core/testing';
import { DomSanitizer } from '@angular/platform-browser';
import { expect, describe, it, beforeEach, vi } from 'vitest';
import { DdrSafePipe } from './ddr-safe.pipe';

describe('DdrSafePipe', () => {
    let pipe: DdrSafePipe;
    let sanitizer: DomSanitizer;

    beforeEach(() => {
        TestBed.configureTestingModule({ providers: [DdrSafePipe] });
        pipe = TestBed.inject(DdrSafePipe);
        sanitizer = TestBed.inject(DomSanitizer);
    });

    it('should trust html by default', () => {
        const spy = vi.spyOn(sanitizer, 'bypassSecurityTrustHtml');

        pipe.transform('<b>hola</b>');

        expect(spy, 'Por defecto debe confiar en el HTML').toHaveBeenCalledWith('<b>hola</b>');
    });

    it('should use the sanitizer method of each type', () => {
        const style = vi.spyOn(sanitizer, 'bypassSecurityTrustStyle');
        const url = vi.spyOn(sanitizer, 'bypassSecurityTrustUrl');
        const resourceUrl = vi.spyOn(sanitizer, 'bypassSecurityTrustResourceUrl');
        const html = vi.spyOn(sanitizer, 'bypassSecurityTrustHtml');

        pipe.transform('color: red', 'style');
        pipe.transform('https://www.ddr-ng.com', 'url');
        pipe.transform('https://www.youtube.com/embed/x', 'resourceUrl');
        pipe.transform('<i>x</i>', 'html');

        expect(style, 'type style').toHaveBeenCalledWith('color: red');
        expect(url, 'type url').toHaveBeenCalledWith('https://www.ddr-ng.com');
        expect(resourceUrl, 'type resourceUrl').toHaveBeenCalledWith('https://www.youtube.com/embed/x');
        expect(html, 'type html').toHaveBeenCalledWith('<i>x</i>');
    });
});
