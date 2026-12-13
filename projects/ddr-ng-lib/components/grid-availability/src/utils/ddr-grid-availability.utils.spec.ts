import { expect, describe, it } from 'vitest';
import { isoWeek, isoWeekDays, isoWeeksInYear, toEndMinutes, toHour, toMinutes, updateAvailability } from './ddr-grid-availability.utils';

describe('ddr-grid-availability utils', () => {
    it('should convert hours and minutes', () => {
        expect(toMinutes('09:30'), 'Debe pasar HH:mm a minutos').toBe(570);
        expect(toEndMinutes('00:00'), '00:00 como fin es el final del día').toBe(1440);
        expect(toHour(570), 'Debe pasar minutos a HH:mm').toBe('09:30');
        expect(toHour(1440), '1440 minutos es 00:00').toBe('00:00');
    });

    it('should calculate ISO weeks', () => {
        expect(isoWeek(new Date(2026, 0, 1)), 'El 1/1/2026 es la semana 1 de 2026').toEqual({ year: 2026, week: 1 });
        expect(isoWeek(new Date(2027, 0, 1)), 'El 1/1/2027 es la semana 53 de 2026').toEqual({ year: 2026, week: 53 });
        expect(isoWeeksInYear(2026), '2026 tiene 53 semanas').toBe(53);
        expect(isoWeeksInYear(2025), '2025 tiene 52 semanas').toBe(52);

        const days = isoWeekDays(2026, 1);
        expect(days.length, 'Una semana tiene 7 días').toBe(7);
        expect(days[0].getDay(), 'Empieza en lunes').toBe(1);
        expect(days[0].getDate(), 'La semana 1 de 2026 empieza el 29 de diciembre').toBe(29);
        expect(days[6].getDay(), 'Termina en domingo').toBe(0);
    });

    it('should add and merge availability ranges', () => {
        const result = updateAvailability([{ dayweek: 1, startHour: '09:00', endHour: '10:00' }], 1, 600, 630, true);
        expect(result, 'Debe fusionar rangos contiguos').toEqual([{ dayweek: 1, startHour: '09:00', endHour: '10:30' }]);
    });

    it('should remove a range splitting the availability', () => {
        const availability = [
            { dayweek: 2, startHour: '08:00', endHour: '09:00' },
            { dayweek: 1, startHour: '09:00', endHour: '11:00' },
        ];
        const result = updateAvailability(availability, 1, 570, 600, false);
        expect(result, 'Debe partir el rango y mantener los otros días').toEqual([
            { dayweek: 1, startHour: '09:00', endHour: '09:30' },
            { dayweek: 1, startHour: '10:00', endHour: '11:00' },
            { dayweek: 2, startHour: '08:00', endHour: '09:00' },
        ]);
    });
});
