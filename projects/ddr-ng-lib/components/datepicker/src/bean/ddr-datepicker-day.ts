export interface DdrDatepickerDay {
  date: Date;
  day: number;
  selected: boolean;
  today: boolean;
  disabled: boolean;
  label: string;
  /** Día del mes anterior o siguiente que rellena la cuadrícula (showOtherMonths) */
  otherMonth: boolean;
}
