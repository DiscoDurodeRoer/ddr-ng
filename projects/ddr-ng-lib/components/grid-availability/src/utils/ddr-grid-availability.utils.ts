import { DdrAvailability } from '../bean/ddr-availability';

export const MINUTES_DAY: number = 24 * 60;

/** 'HH:mm' -> minutos desde las 00:00 */
export function toMinutes(hour: string): number {
    const [hours, minutes] = hour.split(':').map(Number);
    return (hours || 0) * 60 + (minutes || 0);
}

/** Minutos de fin: '00:00' (o '24:00') significa el final del día */
export function toEndMinutes(hour: string): number {
    const minutes: number = toMinutes(hour);
    return minutes === 0 ? MINUTES_DAY : minutes;
}

/** minutos -> 'HH:mm' (1440 -> '00:00') */
export function toHour(minutes: number): string {
    const value: number = ((minutes % MINUTES_DAY) + MINUTES_DAY) % MINUTES_DAY;
    return `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;
}

/** Date | 'YYYY-MM-DD HH:mm' | ISO -> Date */
export function toDate(value: Date | string): Date {
    return value instanceof Date ? value : new Date(value.includes('T') ? value : value.replace(' ', 'T'));
}

/** Fecha con la hora indicada en minutos */
export function atMinutes(date: Date, minutes: number): Date {
    const result: Date = new Date(date);
    result.setHours(0, 0, 0, 0);
    result.setMinutes(minutes);
    return result;
}

export function isSameDay(a: Date, b: Date): boolean {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/** Año y semana ISO 8601 de una fecha */
export function isoWeek(date: Date): { year: number; week: number } {
    const day: Date = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNumber: number = day.getUTCDay() || 7;
    day.setUTCDate(day.getUTCDate() + 4 - dayNumber);
    const yearStart: Date = new Date(Date.UTC(day.getUTCFullYear(), 0, 1));
    const week: number = Math.ceil(((day.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
    return { year: day.getUTCFullYear(), week };
}

/** Número de semanas ISO del año (52 o 53) */
export function isoWeeksInYear(year: number): number {
    return isoWeek(new Date(year, 11, 28)).week;
}

/** Los 7 días (lunes a domingo) de la semana ISO */
export function isoWeekDays(year: number, week: number): Date[] {
    const jan4: Date = new Date(year, 0, 4);
    const jan4Day: number = jan4.getDay() || 7;
    return Array.from({ length: 7 }, (_, index: number) =>
        new Date(year, 0, 4 - jan4Day + 1 + (week - 1) * 7 + index));
}

/** Añade o quita el rango [start, end) de la disponibilidad de un día y fusiona los rangos contiguos */
export function updateAvailability(availability: DdrAvailability[], dayweek: number, start: number, end: number, add: boolean): DdrAvailability[] {
    let ranges: [number, number][] = availability
        .filter((item: DdrAvailability) => item.dayweek === dayweek)
        .map((item: DdrAvailability) => [toMinutes(item.startHour), toEndMinutes(item.endHour)] as [number, number]);

    if (add) {
        ranges.push([start, end]);
    } else {
        ranges = ranges.flatMap(([rangeStart, rangeEnd]: [number, number]) => {
            if (end <= rangeStart || start >= rangeEnd) {
                return [[rangeStart, rangeEnd] as [number, number]];
            }
            const rest: [number, number][] = [];
            if (rangeStart < start) rest.push([rangeStart, start]);
            if (end < rangeEnd) rest.push([end, rangeEnd]);
            return rest;
        });
    }

    const merged: [number, number][] = [];
    for (const range of ranges.sort((a, b) => a[0] - b[0])) {
        const last: [number, number] | undefined = merged[merged.length - 1];
        if (last && range[0] <= last[1]) {
            last[1] = Math.max(last[1], range[1]);
        } else {
            merged.push([range[0], range[1]]);
        }
    }

    return [
        ...availability.filter((item: DdrAvailability) => item.dayweek !== dayweek),
        ...merged.map(([rangeStart, rangeEnd]: [number, number]) => ({ dayweek, startHour: toHour(rangeStart), endHour: toHour(rangeEnd) })),
    ].sort((a: DdrAvailability, b: DdrAvailability) =>
        a.dayweek - b.dayweek || toMinutes(a.startHour) - toMinutes(b.startHour));
}
