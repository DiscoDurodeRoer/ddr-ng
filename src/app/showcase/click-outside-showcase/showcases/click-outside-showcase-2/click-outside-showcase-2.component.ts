import { Component, signal, WritableSignal } from '@angular/core';
import { DdrButtonComponent } from 'ddr-ng/components/button';
import { DdrClickOutsideDirective } from 'ddr-ng/directives/click-outside';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'click-outside-showcase-2',
  templateUrl: './click-outside-showcase-2.component.html',
  styleUrl: './click-outside-showcase-2.component.scss',
  imports: [
    DdrButtonComponent,
    DdrClickOutsideDirective,
    DdrTranslatePipe
  ]
})
export class ClickOutsideShowcase2Component {

  public readonly options: string[] = [
    'clickoutside.menu.profile',
    'clickoutside.menu.settings',
    'clickoutside.menu.logout'
  ];

  public open: WritableSignal<boolean> = signal<boolean>(false);
  public selected: WritableSignal<string> = signal<string>('');

  select(option: string) {
    this.selected.set(option);
    this.open.set(false);
  }
}
