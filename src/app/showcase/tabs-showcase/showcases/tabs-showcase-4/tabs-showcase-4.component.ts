import { Component } from '@angular/core';
import {
  DdrTabItemComponent,
  DdrTabsComponent
} from 'ddr-ng/components/tabs';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'tabs-showcase-4',
  imports: [
    DdrTabsComponent,
    DdrTabItemComponent,
    DdrTranslatePipe
  ],
  templateUrl: './tabs-showcase-4.component.html',
})
export class TabsShowcase4Component { }
