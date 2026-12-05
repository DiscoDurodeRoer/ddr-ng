import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expect, describe, it } from 'vitest';
import { DdrSkeletonDirective } from './ddr-skeleton.directive';

@Component({
    imports: [DdrSkeletonDirective],
    template: `
        <span class="default" ddrSkeleton></span>
        <span class="custom" ddrSkeleton skeletonWidth="200px" skeletonHeight="2rem" skeletonBorderRadius="50%"></span>
    `
})
class SkeletonHostComponent { }

describe('DdrSkeletonDirective', () => {
    let fixture: ComponentFixture<SkeletonHostComponent>;

    const el = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement;

    const create = async () => {
        await TestBed.configureTestingModule({ imports: [SkeletonHostComponent] }).compileComponents();
        fixture = TestBed.createComponent(SkeletonHostComponent);
        fixture.detectChanges();
    };

    it('should add the skeleton class and the default dimensions', async () => {
        await create();
        const element = el('.default');

        expect(element.classList.contains('skeleton'), 'Debe añadirse la clase skeleton').toBe(true);
        expect(element.style.width, 'Ancho por defecto').toBe('100%');
        expect(element.style.height, 'Alto por defecto').toBe('1rem');
        expect(element.style.borderRadius, 'Borde redondeado por defecto').toBe('0.5rem');
        expect(element.style.display, 'Debe mostrarse como inline-block').toBe('inline-block');
    });

    it('should apply skeletonWidth, skeletonHeight and skeletonBorderRadius', async () => {
        await create();
        const element = el('.custom');

        expect(element.style.width, 'Debe aplicarse skeletonWidth').toBe('200px');
        expect(element.style.height, 'Debe aplicarse skeletonHeight').toBe('2rem');
        expect(element.style.borderRadius, 'Debe aplicarse skeletonBorderRadius').toBe('50%');
    });
});
