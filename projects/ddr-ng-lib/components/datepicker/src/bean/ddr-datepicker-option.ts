/** Celda de las vistas de meses y años del datepicker */
export interface DdrDatepickerOption {
  /** Mes (0-11) o año */
  value: number;
  /** Texto visible */
  label: string;
  /** Contiene la fecha seleccionada */
  selected: boolean;
  /** Contiene el día de hoy */
  current: boolean;
  /** Fuera de minDate/maxDate/minYear/maxYear */
  disabled: boolean;
}
