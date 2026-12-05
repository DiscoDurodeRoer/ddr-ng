import { expect, describe, it } from 'vitest';
import { DdrNestedPropertyPipe } from './ddr-nested-property.pipe';

describe('DdrNestedPropertyPipe', () => {
    const pipe = new DdrNestedPropertyPipe();
    const person = { name: 'Fernando', address: { city: 'Madrid', zip: { code: '28001' } }, tags: ['a', 'b'], age: 0 };

    it('should return a first level property', () => {
        expect(pipe.transform(person, 'name'), 'Propiedad de primer nivel').toBe('Fernando');
    });

    it('should return a nested property using dots', () => {
        expect(pipe.transform(person, 'address.city'), 'Propiedad anidada').toBe('Madrid');
        expect(pipe.transform(person, 'address.zip.code'), 'Propiedad anidada en varios niveles').toBe('28001');
    });

    it('should access array positions', () => {
        expect(pipe.transform(person, 'tags.1'), 'Posición de un array').toBe('b');
    });

    it('should keep falsy values that are not null or undefined', () => {
        expect(pipe.transform(person, 'age'), 'Un 0 no debe convertirse en cadena vacía').toBe(0);
    });

    it('should return an empty string when the path does not exist', () => {
        expect(pipe.transform(person, 'address.country'), 'Propiedad inexistente').toBe('');
        expect(pipe.transform(person, 'phone.number'), 'Ruta inexistente en varios niveles').toBe('');
    });

    it('should return an empty string without object or path', () => {
        expect(pipe.transform(null, 'name'), 'Sin objeto').toBe('');
        expect(pipe.transform(person, ''), 'Sin ruta').toBe('');
    });
});
