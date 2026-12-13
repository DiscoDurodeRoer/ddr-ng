import { provideHttpClient, withXhr } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, vi, beforeEach, afterEach } from 'vitest';
import { DdrGridAvailabilityComponent } from './ddr-grid-availability.component';
import { DdrAvailability } from './bean/ddr-availability';

// Miércoles 9 de diciembre de 2026, 08:00 (semana ISO 50)
const NOW = new Date(2026, 11, 9, 8, 0);

describe('DdrGridAvailabilityComponent', () => {
    let fixture: ComponentFixture<DdrGridAvailabilityComponent>;
    let component: DdrGridAvailabilityComponent;

    const slotOf = (dayweek: number, hour: string) =>
        component.slots().find((slot) => slot.dayweek === dayweek && slot.startHour === hour)!;
    const slotButton = (dayweek: number, hour: string) => {
        const rows = fixture.debugElement.queryAll(By.css('tbody tr'));
        const row = rows.find((r) => r.query(By.css('th')).nativeElement.textContent.trim() === hour)!;
        // Columnas: lunes (1) ... domingo (0)
        const column = dayweek === 0 ? 6 : dayweek - 1;
        return row.queryAll(By.css('.ddr-grid-availability__slot'))[column];
    };

    beforeEach(async () => {
        vi.useFakeTimers({ toFake: ['Date'] });
        vi.setSystemTime(NOW);

        await TestBed.configureTestingModule({
            imports: [DdrGridAvailabilityComponent],
            providers: [provideHttpClient(withXhr())],
        }).compileComponents();

        fixture = TestBed.createComponent(DdrGridAvailabilityComponent);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('locale', 'es');
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('should render a row per interval and a column per day', () => {
        fixture.detectChanges();

        expect(fixture.nativeElement.querySelector('.ddr-grid-availability'), 'Debe pintarse el contenedor').not.toBeNull();
        expect(component.hours().length, 'Con 30 minutos hay 48 filas').toBe(48);
        expect(fixture.debugElement.queryAll(By.css('tbody tr')).length, 'Debe pintarse una fila por intervalo').toBe(48);
        expect(component.dayNames(), 'Los días se nombran con el locale').toEqual(['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']);
    });

    it('should clamp minuteInterval', () => {
        fixture.componentRef.setInput('minuteInterval', 120);
        expect(component.minuteInterval(), 'El máximo es 60').toBe(60);
        fixture.componentRef.setInput('minuteInterval', 'abc');
        expect(component.minuteInterval(), 'Un valor no numérico vuelve a 30').toBe(30);
    });

    it('should calculate the status of each slot', () => {
        fixture.componentRef.setInput('availability', [{ dayweek: 4, startHour: '09:00', endHour: '12:00' }]);
        fixture.componentRef.setInput('busy', [{ startDate: '2026-12-10 10:00', endDate: '2026-12-10 11:00' }]);
        fixture.componentRef.setInput('slotDuration', 1);
        fixture.detectChanges();

        expect(slotOf(4, '08:30').status, 'Fuera de la disponibilidad').toBe('no-available');
        expect(slotOf(4, '09:00').status, 'Libre').toBe('free');
        expect(slotOf(4, '09:30').status, 'Se solapa con la ocupación al reservar 1 hora').toBe('not-bookable');
        expect(slotOf(4, '10:00').status, 'Ocupado').toBe('busy');
        expect(slotOf(4, '11:00').status, 'Cabe justo 1 hora antes del fin').toBe('free');
        expect(slotOf(4, '11:30').status, 'No cabe 1 hora antes del fin').toBe('not-bookable');
        expect(slotOf(3, '09:00').status, 'Otro día sin disponibilidad').toBe('no-available');
    });

    it('should apply busy ranges that last several days or cross midnight', () => {
        // Semana 50: jueves 10, viernes 11 y sábado 12 de diciembre de 2026
        fixture.componentRef.setInput('availability', [
            { dayweek: 3, startHour: '00:00', endHour: '03:00' },
            { dayweek: 4, startHour: '09:00', endHour: '14:00' },
            { dayweek: 5, startHour: '09:00', endHour: '14:00' },
            { dayweek: 6, startHour: '09:00', endHour: '14:00' },
        ]);
        fixture.componentRef.setInput('busy', [
            // Vacaciones del jueves a las 10:00 al sábado a las 12:00
            { startDate: new Date(2026, 11, 10, 10, 0), endDate: new Date(2026, 11, 12, 12, 0) },
            // Del martes a las 22:00 al miércoles a las 02:00
            { startDate: '2026-12-08 22:00', endDate: '2026-12-09 02:00' },
        ]);
        fixture.detectChanges();

        expect(slotOf(4, '09:30').status, 'Antes de empezar el rango').toBe('free');
        expect(slotOf(4, '10:00').status, 'Primer día del rango').toBe('busy');
        expect(slotOf(5, '09:00').status, 'Día intermedio').toBe('busy');
        expect(slotOf(5, '13:30').status, 'Día intermedio').toBe('busy');
        expect(slotOf(6, '11:30').status, 'Último día del rango').toBe('busy');
        expect(slotOf(6, '12:00').status, 'Al acabar el rango').toBe('free');
        expect(slotOf(3, '01:30').status, 'Rango que cruza la medianoche').toBe('busy');
        expect(slotOf(3, '02:00').status, 'Al acabar el rango que cruza la medianoche').toBe('free');
    });

    it('should mark blocked slots with their reason, over busy ranges', () => {
        // Jueves 10 y viernes 11 de diciembre de 2026
        fixture.componentRef.setInput('availability', [
            { dayweek: 4, startHour: '09:00', endHour: '14:00' },
            { dayweek: 5, startHour: '09:00', endHour: '14:00' },
        ]);
        fixture.componentRef.setInput('busy', [{ startDate: '2026-12-10 12:00', endDate: '2026-12-10 13:00' }]);
        fixture.componentRef.setInput('blocked', [
            { startDate: '2026-12-10 11:00', endDate: '2026-12-11 10:00', reason: 'Vacaciones' },
            { startDate: '2026-12-11 13:15', endDate: '2026-12-11 13:45' },
        ]);
        fixture.componentRef.setInput('slotDuration', 1);
        fixture.detectChanges();

        expect(slotOf(4, '10:00').status, 'Antes del bloqueo').toBe('free');
        expect(slotOf(4, '10:30').status, 'La reserva de 1 hora entra en el bloqueo').toBe('not-bookable');
        expect(slotOf(4, '11:00').status, 'Bloqueado').toBe('blocked');
        expect(slotOf(4, '11:00').reason, 'Con su motivo').toBe('Vacaciones');
        expect(slotOf(4, '12:00').status, 'El bloqueo tiene prioridad sobre la ocupación').toBe('blocked');
        expect(slotOf(5, '09:30').status, 'El bloqueo dura varios días').toBe('blocked');
        expect(slotOf(5, '10:00').status, 'Al acabar el bloqueo').toBe('free');
        expect(slotOf(5, '10:00').reason, 'Sin bloqueo no hay motivo').toBeUndefined();
        expect(slotOf(5, '13:00').status, 'Un bloqueo que toca parte del hueco lo bloquea').toBe('blocked');
        expect(slotOf(5, '13:00').reason, 'Bloqueo sin motivo').toBeUndefined();
        expect(slotOf(3, '11:00').status, 'Sin disponibilidad el bloqueo no cambia nada').toBe('no-available');

        const button = slotButton(4, '11:00').nativeElement;
        expect(button.className, 'Clase del estado').toContain('ddr-grid-availability__slot--blocked');
        expect(button.getAttribute('aria-label'), 'La etiqueta accesible lleva el motivo').toContain('grid.availability.status.blocked: Vacaciones');
        expect(button.getAttribute('aria-disabled'), 'No se puede pulsar en edición').toBe('true');
        fixture.componentRef.setInput('readonly', true);
        fixture.detectChanges();
        expect(slotButton(4, '11:00').nativeElement.getAttribute('aria-disabled'), 'Ni en solo lectura').toBe('true');
    });

    it('should mark past slots as not available when showDays is enabled', () => {
        fixture.componentRef.setInput('availability', [{ dayweek: 3, startHour: '07:00', endHour: '10:00' }]);
        fixture.componentRef.setInput('showDays', true);
        fixture.detectChanges();

        expect(slotOf(3, '07:00').status, 'Una hora pasada no está disponible').toBe('no-available');
        expect(slotOf(3, '09:00').status, 'Una hora futura está libre').toBe('free');
        expect(slotOf(3, '09:00').date?.getDate(), 'El slot lleva su fecha').toBe(9);
        expect(fixture.nativeElement.querySelector('thead').textContent, 'Debe mostrar el mes').toContain('Diciembre');
    });

    it('should hide the hours without available slots', () => {
        fixture.componentRef.setInput('availability', [{ dayweek: 1, startHour: '09:00', endHour: '10:00' }]);
        fixture.componentRef.setInput('hideNotAvailableHours', true);
        fixture.detectChanges();

        expect(component.rows().map((row) => row.hour), 'Solo deben quedar las horas con huecos').toEqual(['09:00', '09:30']);
    });

    it('should update the availability model when editing', () => {
        fixture.componentRef.setInput('availability', [{ dayweek: 1, startHour: '09:00', endHour: '10:00' }]);
        fixture.detectChanges();

        slotButton(1, '10:00').triggerEventHandler('click');
        fixture.detectChanges();
        expect(component.availability(), 'Debe añadirse y fusionarse el hueco').toEqual([{ dayweek: 1, startHour: '09:00', endHour: '10:30' }]);
        expect(slotOf(1, '10:00').status, 'El hueco pasa a libre').toBe('free');

        slotButton(1, '09:00').triggerEventHandler('click');
        fixture.detectChanges();
        expect(component.availability(), 'Debe quitarse el hueco').toEqual([{ dayweek: 1, startHour: '09:30', endHour: '10:30' }]);
    });

    it('should not edit busy slots', () => {
        fixture.componentRef.setInput('availability', [{ dayweek: 4, startHour: '09:00', endHour: '12:00' }]);
        fixture.componentRef.setInput('busy', [{ startDate: new Date(2026, 11, 10, 10, 0), endDate: new Date(2026, 11, 10, 11, 0) }]);
        fixture.detectChanges();
        const before: DdrAvailability[] = component.availability();

        const button = slotButton(4, '10:00');
        expect(button.nativeElement.getAttribute('aria-disabled'), 'Un hueco ocupado no es editable').toBe('true');
        button.triggerEventHandler('click');
        expect(component.availability(), 'La disponibilidad no cambia').toBe(before);
    });

    it('should emit selectSlot only for free slots in readonly mode', () => {
        fixture.componentRef.setInput('availability', [{ dayweek: 1, startHour: '09:00', endHour: '10:00' }]);
        fixture.componentRef.setInput('readonly', true);
        fixture.detectChanges();
        vi.spyOn(component.selectSlot, 'emit');
        const before: DdrAvailability[] = component.availability();

        slotButton(1, '08:00').triggerEventHandler('click');
        expect(component.selectSlot.emit, 'Un hueco no disponible no se emite').not.toHaveBeenCalled();

        slotButton(1, '09:00').triggerEventHandler('click');
        expect(component.selectSlot.emit, 'Debe emitirse el hueco libre').toHaveBeenCalledWith(expect.objectContaining({ dayweek: 1, startHour: '09:00', endHour: '09:30', status: 'free' }));
        expect(component.availability(), 'En solo lectura no cambia la disponibilidad').toBe(before);
    });

    it('should send repeatWeekly in the selected slot with the repeat weekly checkbox', () => {
        fixture.componentRef.setInput('availability', [{ dayweek: 1, startHour: '09:00', endHour: '10:00' }]);
        fixture.componentRef.setInput('readonly', true);
        fixture.detectChanges();
        vi.spyOn(component.selectSlot, 'emit');

        const checkbox = () => fixture.nativeElement.querySelector('.ddr-grid-availability__repeat-weekly ddr-checkbox');
        expect(checkbox(), 'En solo lectura se pinta el checkbox').not.toBeNull();
        expect(checkbox().textContent, 'Texto por defecto del checkbox').toContain('grid.availability.repeat.weekly');
        expect(component.repeatWeekly(), 'Por defecto no se repite cada semana').toBe(false);

        slotButton(1, '09:00').triggerEventHandler('click');
        expect(component.selectSlot.emit, 'Por defecto se emite repeatWeekly a false').toHaveBeenLastCalledWith(expect.objectContaining({ startHour: '09:00', repeatWeekly: false }));

        checkbox().querySelector('.ddr-checkbox__container--input').click();
        fixture.detectChanges();
        expect(component.repeatWeekly(), 'El checkbox actualiza el model').toBe(true);

        slotButton(1, '09:30').triggerEventHandler('click');
        expect(component.selectSlot.emit, 'Debe emitirse repeatWeekly a true').toHaveBeenLastCalledWith(expect.objectContaining({ startHour: '09:30', repeatWeekly: true }));

        fixture.componentRef.setInput('labelRepeatWeekly', 'Cada semana');
        fixture.detectChanges();
        expect(checkbox().textContent, 'Texto personalizado').toContain('Cada semana');
    });

    it('should hide the repeat weekly checkbox with showRepeatWeekly false', () => {
        fixture.componentRef.setInput('availability', [{ dayweek: 1, startHour: '09:00', endHour: '10:00' }]);
        fixture.componentRef.setInput('readonly', true);
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelector('.ddr-grid-availability__repeat-weekly'), 'Por defecto se pinta el checkbox').not.toBeNull();
        fixture.componentRef.setInput('showRepeatWeekly', false);
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelector('.ddr-grid-availability__repeat-weekly'), 'Con showRepeatWeekly a false no se pinta el checkbox').toBeNull();
    });

    it('should not show the repeat weekly checkbox in edit mode', () => {
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelector('.ddr-grid-availability__repeat-weekly'), 'En edición no se pinta el checkbox').toBeNull();
    });

    it('should select several free slots in readonly multiple mode', () => {
        fixture.componentRef.setInput('availability', [
            { dayweek: 2, startHour: '18:00', endHour: '19:00' },
            { dayweek: 4, startHour: '19:00', endHour: '20:00' },
        ]);
        fixture.componentRef.setInput('readonly', true);
        fixture.componentRef.setInput('multiple', true);
        fixture.detectChanges();
        vi.spyOn(component.selectSlot, 'emit');

        slotButton(2, '18:00').triggerEventHandler('click');
        slotButton(4, '19:00').triggerEventHandler('click');
        slotButton(1, '08:00').triggerEventHandler('click');
        fixture.detectChanges();

        expect(component.selectSlot.emit, 'En selección múltiple no se emite selectSlot').not.toHaveBeenCalled();
        expect(component.selectedSlots().map((slot) => [slot.dayweek, slot.startHour, slot.repeatWeekly]), 'Deben seleccionarse los huecos libres de días distintos')
            .toEqual([[2, '18:00', false], [4, '19:00', false]]);

        const selected = slotButton(2, '18:00').nativeElement;
        expect(selected.getAttribute('aria-pressed'), 'Un hueco seleccionado lleva aria-pressed').toBe('true');
        expect(selected.classList.contains('ddr-grid-availability__slot--selected'), 'Un hueco seleccionado lleva su clase').toBe(true);
        expect(selected.querySelector('.ddr-grid-availability__selected-icon'), 'Un hueco seleccionado lleva un icono').not.toBeNull();
        expect(slotButton(2, '18:30').nativeElement.getAttribute('aria-pressed'), 'Un hueco libre sin seleccionar').toBe('false');
        expect(slotButton(1, '08:00').nativeElement.getAttribute('aria-pressed'), 'Un hueco no seleccionable no es un toggle').toBeNull();

        component.repeatWeekly.set(true);
        fixture.detectChanges();
        expect(component.selectedSlots().every((slot) => slot.repeatWeekly), 'Los seleccionados llevan el nuevo repeatWeekly').toBe(true);

        slotButton(2, '18:00').triggerEventHandler('click');
        fixture.detectChanges();
        expect(component.selectedSlots().map((slot) => [slot.dayweek, slot.startHour]), 'Al pulsar un hueco seleccionado se deselecciona').toEqual([[4, '19:00']]);
        expect(slotButton(2, '18:00').nativeElement.getAttribute('aria-pressed'), 'Ya no está seleccionado').toBe('false');
    });

    it('should keep the selection by date when navigating weeks', () => {
        fixture.componentRef.setInput('availability', [{ dayweek: 4, startHour: '09:00', endHour: '10:00' }]);
        fixture.componentRef.setInput('readonly', true);
        fixture.componentRef.setInput('multiple', true);
        fixture.componentRef.setInput('showDays', true);
        fixture.componentRef.setInput('navigateWeeks', true);
        fixture.detectChanges();

        slotButton(4, '09:00').triggerEventHandler('click');
        component.nextWeek();
        fixture.detectChanges();
        expect(slotButton(4, '09:00').nativeElement.getAttribute('aria-pressed'), 'El mismo día de la semana siguiente no está seleccionado').toBe('false');

        slotButton(4, '09:00').triggerEventHandler('click');
        expect(component.selectedSlots().map((slot) => slot.date?.getDate()), 'Se seleccionan fechas de semanas distintas').toEqual([10, 17]);
    });

    it('should use the badge types for each status', () => {
        fixture.detectChanges();
        const slot = slotOf(1, '09:00');
        expect(component.badgeType({ ...slot, status: 'free' }), 'Libre es success').toBe('success');
        expect(component.badgeType({ ...slot, status: 'busy' }), 'Ocupado es danger').toBe('danger');
        expect(component.badgeType({ ...slot, status: 'not-bookable' }), 'No reservable es warning').toBe('warning');
        expect(fixture.nativeElement.querySelector('.ddr-grid-availability__slot--no-available ddr-badge-pill'), 'Cada hueco es un ddr-badge-pill').not.toBeNull();
    });

    it('should navigate weeks without going back and restart the week with the next year', () => {
        fixture.componentRef.setInput('navigateWeeks', true);
        fixture.detectChanges();

        const week = (): string => fixture.nativeElement.querySelector('.ddr-grid-availability__week').textContent.trim();
        const buttons = () => fixture.debugElement.queryAll(By.css('.ddr-grid-availability__navigation-button'));
        expect(week(), 'Debe mostrar la semana y el año').toContain('50 - 2026');
        expect(buttons()[0].nativeElement.disabled, 'No se puede ir hacia atrás desde la semana actual').toBe(true);

        component.previousWeek();
        expect(component.currentWeek(), 'previousWeek no retrocede').toEqual({ year: 2026, week: 50 });

        for (let i = 0; i < 3; i++) {
            buttons()[1].triggerEventHandler('click');
        }
        fixture.detectChanges();
        expect(component.currentWeek(), '2026 tiene 53 semanas').toEqual({ year: 2026, week: 53 });

        buttons()[1].triggerEventHandler('click');
        fixture.detectChanges();
        expect(week(), 'Al pasar de año se reinicia la semana').toContain('1 - 2027');
        expect(buttons()[0].nativeElement.disabled, 'Ya se puede volver atrás').toBe(false);

        buttons()[0].triggerEventHandler('click');
        fixture.detectChanges();
        expect(component.currentWeek(), 'Vuelve a la última semana del año anterior').toEqual({ year: 2026, week: 53 });
    });

    it('should show the note when given', () => {
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelector('.ddr-grid-availability__note'), 'Sin nota no se pinta').toBeNull();

        fixture.componentRef.setInput('note', 'Horario peninsular');
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelector('.ddr-grid-availability__note').textContent.trim(), 'Debe pintar la nota').toBe('Horario peninsular');
    });

    it('should show ddr-no-data in readonly mode when there is no availability', () => {
        fixture.componentRef.setInput('readonly', true);
        fixture.componentRef.setInput('navigateWeeks', true);
        fixture.componentRef.setInput('labelNoData', 'Sin disponibilidad');
        fixture.detectChanges();

        const noData = () => fixture.nativeElement.querySelector('ddr-no-data');
        expect(component.noData(), 'Sin disponibilidad no hay datos').toBe(true);
        expect(noData(), 'Debe pintarse ddr-no-data').not.toBeNull();
        expect(noData().textContent.trim(), 'Debe pintar el texto').toBe('Sin disponibilidad');
        expect(noData().querySelector('i').className, 'Icono por defecto').toBe('bi bi-calendar-x');
        expect(fixture.nativeElement.querySelector('table'), 'No se pinta la rejilla').toBeNull();
        expect(fixture.nativeElement.querySelector('.ddr-grid-availability__navigation'), 'Sin franjas no se pinta la navegación por semanas').toBeNull();

        fixture.componentRef.setInput('iconNoData', 'bi bi-inbox');
        fixture.detectChanges();
        expect(noData().querySelector('i').className, 'Icono personalizado').toBe('bi bi-inbox');

        fixture.componentRef.setInput('availability', [{ dayweek: 4, startHour: '09:00', endHour: '10:00' }]);
        fixture.detectChanges();
        expect(noData(), 'Con disponibilidad no se pinta ddr-no-data').toBeNull();
        expect(fixture.nativeElement.querySelector('table'), 'Se pinta la rejilla').not.toBeNull();
        expect(fixture.nativeElement.querySelector('.ddr-grid-availability__navigation'), 'Con franjas vuelve la navegación por semanas').not.toBeNull();
    });

    it('should show the days with their reason and the next week button when the week has no slots left', () => {
        // Miércoles 9, 08:00: el lunes y el martes ya han pasado y la franja del miércoles (07:00 - 08:00) también
        fixture.componentRef.setInput('availability', [
            { dayweek: 1, startHour: '09:00', endHour: '10:00' },
            { dayweek: 3, startHour: '07:00', endHour: '08:00' },
        ]);
        fixture.componentRef.setInput('readonly', true);
        fixture.componentRef.setInput('showDays', true);
        fixture.componentRef.setInput('navigateWeeks', true);
        fixture.componentRef.setInput('labelNoSlotsWeek', 'Sin huecos');
        fixture.componentRef.setInput('labelViewNextWeek', 'Siguiente');
        fixture.detectChanges();

        const emptyWeek = () => fixture.nativeElement.querySelector('.ddr-grid-availability__empty-week');
        expect(component.emptyWeek(), 'La semana no tiene huecos').toBe(true);
        expect(emptyWeek(), 'Debe pintarse el estado de semana vacía').not.toBeNull();
        expect(fixture.nativeElement.querySelector('ddr-no-data'), 'No se pinta ddr-no-data').toBeNull();
        expect(emptyWeek().querySelectorAll('.ddr-grid-availability__day').length, 'Se mantienen los 7 días').toBe(7);
        expect(component.dayReasons().map((reason) => reason.type), 'Motivo de cada día').toEqual(
            ['past', 'past', 'past', 'no-schedule', 'no-schedule', 'no-schedule', 'no-schedule']);
        expect(emptyWeek().querySelectorAll('.ddr-grid-availability__day--past').length, 'Los días pasados se atenúan').toBe(3);
        expect(emptyWeek().querySelector('.ddr-grid-availability__day-reason--past').textContent.trim(), 'Texto del motivo').toBe('grid.availability.day.past');
        expect(emptyWeek().querySelector('.ddr-grid-availability__empty-week-message').textContent, 'Mensaje').toContain('Sin huecos');

        const button = emptyWeek().querySelector('.ddr-grid-availability__empty-week-button button');
        expect(button.textContent, 'Texto del botón').toContain('Siguiente');
        button.click();
        fixture.detectChanges();
        expect(component.currentWeek().week, 'Pasa a la semana siguiente').toBe(51);
        expect(emptyWeek(), 'La semana siguiente tiene huecos').toBeNull();
        expect(slotOf(1, '09:00').status, 'Hueco libre el lunes siguiente').toBe('free');
    });

    it('should show the blocked reasons of each day when the whole week is blocked', () => {
        // Semana 50: lunes 7 a domingo 13 de diciembre de 2026, sin showDays
        fixture.componentRef.setInput('availability',
            [1, 2, 3, 4, 5].map((dayweek: number) => ({ dayweek, startHour: '09:00', endHour: '14:00' })));
        fixture.componentRef.setInput('blocked', [
            { startDate: '2026-12-07 00:00', endDate: '2026-12-09 23:59', reason: 'Vacaciones' },
            { startDate: '2026-12-10 00:00', endDate: '2026-12-11 12:00', reason: 'Enfermedad' },
            { startDate: '2026-12-11 12:00', endDate: '2026-12-11 23:59' },
        ]);
        fixture.componentRef.setInput('readonly', true);
        fixture.detectChanges();

        expect(component.emptyWeek(), 'Sin huecos libres por los bloqueos').toBe(true);
        expect(component.dayReasons(), 'Motivo de cada día').toEqual([
            { type: 'blocked', reasons: ['Vacaciones'] },
            { type: 'blocked', reasons: ['Vacaciones'] },
            { type: 'blocked', reasons: ['Vacaciones'] },
            { type: 'blocked', reasons: ['Enfermedad'] },
            { type: 'blocked', reasons: ['Enfermedad', 'grid.availability.status.blocked'] },
            { type: 'no-schedule' },
            { type: 'no-schedule' },
        ]);
        const reasons = fixture.nativeElement.querySelectorAll('.ddr-grid-availability__day-reason--blocked');
        expect(reasons.length, 'Cinco días bloqueados').toBe(5);
        expect(reasons[0].textContent.trim(), 'Se pinta el motivo').toBe('Vacaciones');
        expect(fixture.nativeElement.querySelectorAll('.ddr-grid-availability__day--past').length, 'Sin showDays no hay días pasados').toBe(0);

        // Con una ocupación se pinta la rejilla
        fixture.componentRef.setInput('blocked', [{ startDate: '2026-12-07 00:00', endDate: '2026-12-11 13:00' }]);
        fixture.componentRef.setInput('busy', [{ startDate: '2026-12-11 13:00', endDate: '2026-12-11 14:00' }]);
        fixture.detectChanges();
        expect(component.emptyWeek(), 'Con una ocupación no es una semana vacía').toBe(false);
        expect(fixture.nativeElement.querySelector('.ddr-grid-availability__slot--busy'), 'Se pinta la rejilla').not.toBeNull();
    });

    it('should not show the next week button in an empty week without navigateWeeks', () => {
        fixture.componentRef.setInput('availability', [{ dayweek: 1, startHour: '09:00', endHour: '10:00' }]);
        fixture.componentRef.setInput('readonly', true);
        fixture.componentRef.setInput('showDays', true);
        fixture.detectChanges();
        expect(component.emptyWeek(), 'La semana no tiene huecos').toBe(true);
        expect(fixture.nativeElement.querySelector('.ddr-grid-availability__empty-week-button'), 'Sin navegación no hay botón').toBeNull();
    });

    it('should show the grid in edit mode even without availability', () => {
        fixture.detectChanges();
        expect(component.noData(), 'En edición nunca hay estado vacío').toBe(false);
        expect(fixture.nativeElement.querySelector('ddr-no-data'), 'No se pinta ddr-no-data').toBeNull();
        expect(fixture.nativeElement.querySelector('table'), 'Se pinta la rejilla para poder editar').not.toBeNull();
    });
});
