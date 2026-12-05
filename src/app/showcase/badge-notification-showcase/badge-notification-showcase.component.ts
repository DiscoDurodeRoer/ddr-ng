import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { BadgeNotificationShowcase1Component } from './showcases/badge-notification-showcase-1/badge-notification-showcase-1.component';
import { BadgeNotificationShowcase2Component } from './showcases/badge-notification-showcase-2/badge-notification-showcase-2.component';
import { BadgeNotificationShowcase3Component } from './showcases/badge-notification-showcase-3/badge-notification-showcase-3.component';
import { BadgeNotificationShowcase4Component } from './showcases/badge-notification-showcase-4/badge-notification-showcase-4.component';
import { BadgeNotificationShowcase5Component } from './showcases/badge-notification-showcase-5/badge-notification-showcase-5.component';
import { BadgeNotificationShowcase6Component } from './showcases/badge-notification-showcase-6/badge-notification-showcase-6.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'badge-notification-showcase',
  templateUrl: './badge-notification-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    BadgeNotificationShowcase1Component,
    BadgeNotificationShowcase2Component,
    BadgeNotificationShowcase3Component,
    BadgeNotificationShowcase4Component,
    BadgeNotificationShowcase5Component,
    BadgeNotificationShowcase6Component,
    DdrTranslatePipe,
  ],
})
export class BadgeNotificationShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'badge-notification-showcase/showcases/badge-notification-showcase-1/badge-notification-showcase-1.component',
      },
      {
        source: 'badge-notification-showcase/showcases/badge-notification-showcase-2/badge-notification-showcase-2.component',
      },
      {
        source: 'badge-notification-showcase/showcases/badge-notification-showcase-3/badge-notification-showcase-3.component',
      },
      {
        source: 'badge-notification-showcase/showcases/badge-notification-showcase-4/badge-notification-showcase-4.component',
      },
      {
        source: 'badge-notification-showcase/showcases/badge-notification-showcase-5/badge-notification-showcase-5.component',
      },
      {
        source: 'badge-notification-showcase/showcases/badge-notification-showcase-6/badge-notification-showcase-6.component',
      }
    ],
    api: {
      selector: 'ddrNotification',
      inputs: [
        {
          name: 'showNotifications',
          description: 'badge.notification.input.shownotifications'
        },
        {
          name: 'numberNotifications',
          description: 'badge.notification.input.numbernotifications'
        },
        {
          name: 'limitNotifications',
          description: 'badge.notification.input.limitnotifications'
        },
        {
          name: 'elementToInsert',
          description: 'badge.notification.input.elementtoinsert'
        },
        {
          name: 'positionTop',
          description: 'badge.notification.input.positiontop'
        },
        {
          name: 'positionRight',
          description: 'badge.notification.input.positionright'
        }
      ]
    },
    styles: [
      {
        item: {
          class: 'ddr-badge-notification',
          description: 'badge.notification.notification'
        }
      }
    ]
  }
}
