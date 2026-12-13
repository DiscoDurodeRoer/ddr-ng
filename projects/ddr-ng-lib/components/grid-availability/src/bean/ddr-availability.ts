import { DdrSlotStatus } from 'ddr-ng/types';

/** Franja disponible que se repite cada semana. dayweek: 0 = domingo ... 6 = sábado. Horas en formato 'HH:mm' ('00:00' como fin = fin del día) */
export interface DdrAvailability {
    dayweek: number;
    startHour: string;
    endHour: string;
}

/** Rango ocupado en una fecha concreta. Las cadenas usan el formato 'YYYY-MM-DD HH:mm' (o ISO) */
export interface DdrBusyRange {
    startDate: Date | string;
    endDate: Date | string;
}

/**
 * Rango de fechas en el que no se atiende aunque haya disponibilidad (vacaciones, enfermedad...). Puede durar varios días.
 * reason es el motivo que se muestra en el tooltip y la etiqueta accesible del hueco (admite clave de traducción)
 */
export interface DdrBlockedRange extends DdrBusyRange {
    reason?: string;
}

/** Hueco de la rejilla */
export interface DdrSlot {
    id: number;
    dayweek: number;
    date?: Date;
    startHour: string;
    endHour: string;
    status: DdrSlotStatus;
    /** Motivo del bloqueo cuando status es 'blocked' */
    reason?: string;
    /** Valor del checkbox "repetir cada semana" al seleccionar el hueco en modo solo lectura. El componente solo lo informa */
    repeatWeekly?: boolean;
}

/** Motivo por el que un día no tiene huecos libres en la semana vacía */
export interface DdrDayReason {
    type: 'past' | 'blocked' | 'no-schedule';
    /** Motivos de los bloqueos del día (texto o clave de traducción) */
    reasons?: string[];
}
