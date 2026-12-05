import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, beforeEach } from 'vitest';
import { DdrLoadIframeDirective } from './ddr-load-iframe.directive';

@Component({
    imports: [DdrLoadIframeDirective],
    template: `
        <iframe class="frame" ddrLoadIframe (loadIframe)="loads = loads + 1"></iframe>
        <div class="not-frame" ddrLoadIframe (loadIframe)="divLoads = divLoads + 1"></div>
    `
})
class LoadIframeHostComponent {
    loads = 0;
    divLoads = 0;
}

describe('DdrLoadIframeDirective', () => {
    let fixture: ComponentFixture<LoadIframeHostComponent>;
    let host: LoadIframeHostComponent;

    const directive = (selector: string) =>
        fixture.debugElement.query(By.css(selector)).injector.get(DdrLoadIframeDirective);

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [LoadIframeHostComponent] }).compileComponents();
        fixture = TestBed.createComponent(LoadIframeHostComponent);
        host = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should emit loadIframe when the iframe content has loaded', () => {
        const iframe = fixture.nativeElement.querySelector('.frame') as HTMLIFrameElement;
        iframe.contentDocument?.body.appendChild(document.createElement('p'));

        directive('.frame').onLoad();

        expect(host.loads, 'Debe emitirse al cargar el iframe con contenido').toBe(1);
    });

    it('should not emit when the iframe body is still empty', () => {
        const iframe = fixture.nativeElement.querySelector('.frame') as HTMLIFrameElement;
        iframe.contentDocument?.body.replaceChildren();

        directive('.frame').onLoad();

        expect(host.loads, 'No debe emitirse si el iframe no tiene contenido').toBe(0);
    });

    it('should ignore elements that are not iframes', () => {
        directive('.not-frame').onLoad();

        expect(host.divLoads, 'No debe emitirse en elementos que no son iframe').toBe(0);
    });
});
