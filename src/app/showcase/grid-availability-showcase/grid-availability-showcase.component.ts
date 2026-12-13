import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { CLASSES, Documentation } from '../base-showcase/bean/documentation';
import { GridAvailabilityShowcase1Component } from './showcases/grid-availability-showcase-1/grid-availability-showcase-1.component';
import { GridAvailabilityShowcase2Component } from './showcases/grid-availability-showcase-2/grid-availability-showcase-2.component';
import { GridAvailabilityShowcase3Component } from './showcases/grid-availability-showcase-3/grid-availability-showcase-3.component';
import { GridAvailabilityShowcase4Component } from './showcases/grid-availability-showcase-4/grid-availability-showcase-4.component';
import { GridAvailabilityShowcase5Component } from './showcases/grid-availability-showcase-5/grid-availability-showcase-5.component';
import { GridAvailabilityShowcase6Component } from './showcases/grid-availability-showcase-6/grid-availability-showcase-6.component';
import { GridAvailabilityShowcase7Component } from './showcases/grid-availability-showcase-7/grid-availability-showcase-7.component';

@Component({
  selector: 'grid-availability-showcase',
  templateUrl: './grid-availability-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    DdrTranslatePipe,
    GridAvailabilityShowcase1Component,
    GridAvailabilityShowcase2Component,
    GridAvailabilityShowcase3Component,
    GridAvailabilityShowcase4Component,
    GridAvailabilityShowcase5Component,
    GridAvailabilityShowcase6Component,
    GridAvailabilityShowcase7Component
  ],
})
export class GridAvailabilityShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'grid-availability-showcase/showcases/grid-availability-showcase-1/grid-availability-showcase-1.component',
        classes: [CLASSES['DdrAvailability']]
      },
      {
        source: 'grid-availability-showcase/showcases/grid-availability-showcase-2/grid-availability-showcase-2.component',
        classes: [CLASSES['DdrAvailability'], CLASSES['DdrBusyRange'], CLASSES['DdrSlot']]
      },
      {
        source: 'grid-availability-showcase/showcases/grid-availability-showcase-3/grid-availability-showcase-3.component',
        classes: [CLASSES['DdrAvailability']]
      },
      {
        source: 'grid-availability-showcase/showcases/grid-availability-showcase-4/grid-availability-showcase-4.component',
        classes: [CLASSES['DdrAvailability']]
      },
      {
        source: 'grid-availability-showcase/showcases/grid-availability-showcase-5/grid-availability-showcase-5.component',
        classes: [CLASSES['DdrAvailability'], CLASSES['DdrSlot']]
      },
      {
        source: 'grid-availability-showcase/showcases/grid-availability-showcase-6/grid-availability-showcase-6.component',
        classes: [CLASSES['DdrAvailability'], CLASSES['DdrBusyRange'], CLASSES['DdrSlot']]
      },
      {
        source: 'grid-availability-showcase/showcases/grid-availability-showcase-7/grid-availability-showcase-7.component',
        classes: [CLASSES['DdrAvailability'], CLASSES['DdrBusyRange'], CLASSES['DdrBlockedRange'], CLASSES['DdrSlot']]
      }
    ],
    api: {},
    translations: [
      { item: { name: 'grid.availability.week', description: 'grid.availability.translation.week' } },
      { item: { name: 'grid.availability.previous.week', description: 'grid.availability.translation.previous.week' } },
      { item: { name: 'grid.availability.next.week', description: 'grid.availability.translation.next.week' } },
      { item: { name: 'grid.availability.no.data', description: 'grid.availability.translation.no.data' } },
      { item: { name: 'grid.availability.no.slots.week', description: 'grid.availability.translation.no.slots.week' } },
      { item: { name: 'grid.availability.view.next.week', description: 'grid.availability.translation.view.next.week' } },
      { item: { name: 'grid.availability.day.past', description: 'grid.availability.translation.day.reason' } },
      { item: { name: 'grid.availability.day.no-schedule', description: 'grid.availability.translation.day.reason' } },
      { item: { name: 'grid.availability.status.free', description: 'grid.availability.translation.status' } },
      { item: { name: 'grid.availability.status.busy', description: 'grid.availability.translation.status' } },
      { item: { name: 'grid.availability.status.not-bookable', description: 'grid.availability.translation.status' } },
      { item: { name: 'grid.availability.status.no-available', description: 'grid.availability.translation.status' } },
      { item: { name: 'grid.availability.status.blocked', description: 'grid.availability.translation.status' } },
      { item: { name: 'grid.availability.repeat.weekly', description: 'grid.availability.translation.repeat.weekly' } },
    ],
    styles: [
      { item: { class: 'ddr-grid-availability', description: 'grid.availability.style' } },
      { item: { class: 'ddr-grid-availability__navigation', description: 'grid.availability.style.navigation' } },
      { item: { class: 'ddr-grid-availability__navigation-button', description: 'grid.availability.style.navigation.button' } },
      { item: { class: 'ddr-grid-availability__week', description: 'grid.availability.style.week' } },
      { item: { class: 'ddr-grid-availability__note', description: 'grid.availability.style.note' } },
      { item: { class: 'ddr-grid-availability__no-data', description: 'grid.availability.style.no.data' } },
      { item: { class: 'ddr-grid-availability__empty-week', description: 'grid.availability.style.empty.week' } },
      { item: { class: 'ddr-grid-availability__day--past', description: 'grid.availability.style.day.past' } },
      { item: { class: 'ddr-grid-availability__day-reason', description: 'grid.availability.style.day.reason' } },
      { item: { class: 'ddr-grid-availability__day-reason--past', description: 'grid.availability.style.day.reason.type' } },
      { item: { class: 'ddr-grid-availability__day-reason--no-schedule', description: 'grid.availability.style.day.reason.type' } },
      { item: { class: 'ddr-grid-availability__day-reason--blocked', description: 'grid.availability.style.day.reason.type' } },
      { item: { class: 'ddr-grid-availability__empty-week-message', description: 'grid.availability.style.empty.week.message' } },
      { item: { class: 'ddr-grid-availability__empty-week-button', description: 'grid.availability.style.empty.week.button' } },
      { item: { class: 'ddr-grid-availability__repeat-weekly', description: 'grid.availability.style.repeat.weekly' } },
      { item: { class: 'ddr-grid-availability__table', description: 'grid.availability.style.table' } },
      { item: { class: 'ddr-grid-availability__day', description: 'grid.availability.style.day' } },
      { item: { class: 'ddr-grid-availability__hour', description: 'grid.availability.style.hour' } },
      { item: { class: 'ddr-grid-availability__slot', description: 'grid.availability.style.slot' } },
      { item: { class: 'ddr-grid-availability__slot--selectable', description: 'grid.availability.style.slot.selectable' } },
      { item: { class: 'ddr-grid-availability__slot--selected', description: 'grid.availability.style.slot.selected' } },
      { item: { class: 'ddr-grid-availability__selected-icon', description: 'grid.availability.style.selected.icon' } },
      { item: { class: 'ddr-grid-availability__slot--free', description: 'grid.availability.style.slot.status' } },
      { item: { class: 'ddr-grid-availability__slot--busy', description: 'grid.availability.style.slot.status' } },
      { item: { class: 'ddr-grid-availability__slot--not-bookable', description: 'grid.availability.style.slot.status' } },
      { item: { class: 'ddr-grid-availability__slot--no-available', description: 'grid.availability.style.slot.status' } },
      { item: { class: 'ddr-grid-availability__slot--blocked', description: 'grid.availability.style.slot.status' } },
      { item: { class: 'ddr-grid-availability__badge', description: 'grid.availability.style.badge' } },
    ]
  }

}
