import { Component } from '@angular/core';
import {
  DdrTabItemComponent,
  DdrTabsComponent
} from 'ddr-ng/components/tabs';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'tabs-showcase-5',
  imports: [
    DdrTabsComponent,
    DdrTabItemComponent,
    DdrTranslatePipe
  ],
  templateUrl: './tabs-showcase-5.component.html',
})
export class TabsShowcase5Component { }
