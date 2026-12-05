import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { ToastShowcase1Component } from './showcases/toast-showcase-1/toast-showcase-1.component';
import { ToastShowcase2Component } from './showcases/toast-showcase-2/toast-showcase-2.component';
import { ToastShowcase3Component } from './showcases/toast-showcase-3/toast-showcase-3.component';
import { ToastShowcase4Component } from './showcases/toast-showcase-4/toast-showcase-4.component';
import { ToastShowcase5Component } from './showcases/toast-showcase-5/toast-showcase-5.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'toast-showcase',
  templateUrl: './toast-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    ToastShowcase1Component,
    ToastShowcase2Component,
    ToastShowcase3Component,
    ToastShowcase4Component,
    ToastShowcase5Component,
    DdrTranslatePipe
  ]
})
export class ToastShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'toast-showcase/showcases/toast-showcase-1/toast-showcase-1.component',
      },
      {
        source: 'toast-showcase/showcases/toast-showcase-2/toast-showcase-2.component',
      },
      {
        source: 'toast-showcase/showcases/toast-showcase-3/toast-showcase-3.component',
      },
      {
        source: 'toast-showcase/showcases/toast-showcase-4/toast-showcase-4.component',
      },
      {
        source: 'toast-showcase/showcases/toast-showcase-5/toast-showcase-5.component',
      }
    ],
    service: {
      name: 'DdrToastService',
      methods: [
        {
          item: {
            name: 'addInfoMessage',
            description: 'toast.method.addinfomessage'
          }
        },
        {
          item: {
            name: 'addWarningMessage',
            description: 'toast.method.addwarningmessage'
          }
        },
        {
          item: {
            name: 'addErrorMessage',
            description: 'toast.method.adderrormessage'
          }
        },
        {
          item: {
            name: 'addsuccessmessage',
            description: 'toast.method.addsuccessmessage'
          }
        },
      ]
    },
    styles: [
      {
        item: {
          class: 'ddr-toast-container',
          description: 'toast.style.container'
        }
      },
      {
        item: {
          class: 'ddr-toast-container--top-right',
          description: 'toast.style.container.top.right'
        }
      },
      {
        item: {
          class: 'ddr-toast-container--top-left',
          description: 'toast.style.container.top.left'
        }
      },
      {
        item: {
          class: 'ddr-toast-container--bottom-right',
          description: 'toast.style.container.bottom.right'
        }
      },
      {
        item: {
          class: 'ddr-toast-container--bottom-left',
          description: 'toast.style.container.bottom.left'
        }
      },
      {
        item: {
          class: 'ddr-toast-container__ddr-toast',
          description: 'toast.style.container.toast'
        }
      },
      {
        item: {
          class: 'ddr-toast-container__ddr-toast--info',
          description: 'toast.style.container.toast.info'
        }
      },
      {
        item: {
          class: 'ddr-toast-container__ddr-toast--warning',
          description: 'toast.style.container.toast.warning'
        }
      },
      {
        item: {
          class: 'ddr-toast-container__ddr-toast--danger',
          description: 'toast.style.container.toast.danger'
        }
      },
      {
        item: {
          class: 'ddr-toast-container__ddr-toast--success',
          description: 'toast.style.container.toast.success'
        }
      },
      {
        item: {
          class: 'ddr-toast-container__ddr-toast__title',
          description: 'toast.style.container.toast.title'
        }
      },
      {
        item: {
          class: 'ddr-toast-container__ddr-toast__title__message',
          description: 'toast.style.container.toast.title.message'
        }
      },
      {
        item: {
          class: 'ddr-toast-container__ddr-toast__title__message',
          description: 'toast.style.container.toast.title.message'
        }
      },
      {
        item: {
          class: 'ddr-toast-container__ddr-toast-title__icon',
          description: 'toast.style.container.toast.title.icon'
        }
      },
      {
        item: {
          class: 'ddr-toast-container__ddr-toast__content',
          description: 'toast.style.container.toast.title.content'
        }
      },
    ]
  }

}
