import {
  Component,
  contentChildren,
  effect,
  input,
  InputSignal,
  OutputRefSubscription,
  Signal,
  ViewEncapsulation,
} from '@angular/core';
import { DdrAccordionComponent } from 'ddr-ng/components/accordion';

@Component({
  selector: 'ddr-accordion-multiple',
  templateUrl: './ddr-accordion-multiple.component.html',
  styleUrl: './ddr-accordion-multiple.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class DdrAccordionMultipleComponent {

  readonly allowMultiple: InputSignal<boolean> = input<boolean>(false);

  readonly accordions: Signal<readonly DdrAccordionComponent[]> = contentChildren(DdrAccordionComponent);

  constructor() {
    effect((onCleanup) => {
      const subscriptions: OutputRefSubscription[] = this.accordions().map((accordion: DdrAccordionComponent) =>
        accordion.clickOpen.subscribe((open: boolean) => {
          if (open) {
            this.closeOthers(accordion);
          }
        }),
      );
      onCleanup(() => subscriptions.forEach((subscription: OutputRefSubscription) => subscription.unsubscribe()));
    });
  }

  private closeOthers(opened: DdrAccordionComponent) {
    if (this.allowMultiple()) {
      return;
    }
    this.accordions()
      .filter((accordion: DdrAccordionComponent) => accordion !== opened)
      .forEach((accordion: DdrAccordionComponent) => accordion.close());
  }
}
