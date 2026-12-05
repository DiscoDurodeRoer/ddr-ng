import { DdrDatepickerDay } from './ddr-datepicker-day';

export interface DdrDatepickerMonth {
  /** Primer día del mes */
  date: Date;
  /** Mes y año, p. ej. "marzo 2025" */
  title: string;
  /** Sólo el nombre del mes */
  monthName: string;
  /** Celdas de la cuadrícula: null para los huecos antes del día 1 y después del último (sin showOtherMonths) */
  days: (DdrDatepickerDay | null)[];
}
