import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { LoginShowcase1Component } from './showcases/login-showcase-1/login-showcase-1.component';
import { LoginShowcase2Component } from './showcases/login-showcase-2/login-showcase-2.component';
import { LoginShowcase3Component } from './showcases/login-showcase-3/login-showcase-3.component';
import { LoginShowcase4Component } from './showcases/login-showcase-4/login-showcase-4.component';
import { LoginShowcase5Component } from './showcases/login-showcase-5/login-showcase-5.component';
import { LoginShowcase6Component } from './showcases/login-showcase-6/login-showcase-6.component';
import { LoginShowcase7Component } from './showcases/login-showcase-7/login-showcase-7.component';
import { LoginShowcase8Component } from './showcases/login-showcase-8/login-showcase-8.component';
import { CLASSES, Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'login-showcase',
  templateUrl: './login-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    LoginShowcase1Component,
    LoginShowcase2Component,
    LoginShowcase3Component,
    LoginShowcase4Component,
    LoginShowcase5Component,
    LoginShowcase6Component,
    LoginShowcase7Component,
    LoginShowcase8Component,
    DdrTranslatePipe]
})
export class LoginShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'login-showcase/showcases/login-showcase-1/login-showcase-1.component',
        classes: [
          CLASSES['DdrAuth']
        ]
      },
      {
        source: 'login-showcase/showcases/login-showcase-2/login-showcase-2.component',
        classes: [
          CLASSES['DdrAuth']
        ]
      },
      {
        source: 'login-showcase/showcases/login-showcase-3/login-showcase-3.component',
        classes: [
          CLASSES['DdrAuth']
        ]
      },
      {
        source: 'login-showcase/showcases/login-showcase-4/login-showcase-4.component',
        classes: [
          CLASSES['DdrAuth']
        ]
      },
      {
        source: 'login-showcase/showcases/login-showcase-5/login-showcase-5.component',
        classes: [
          CLASSES['DdrAuth']
        ]
      },
      {
        source: 'login-showcase/showcases/login-showcase-6/login-showcase-6.component',
        classes: [
          CLASSES['DdrAuth']
        ]
      },
      {
        source: 'login-showcase/showcases/login-showcase-7/login-showcase-7.component',
        classes: [
          CLASSES['DdrAuth']
        ]
      },
      {
        source: 'login-showcase/showcases/login-showcase-8/login-showcase-8.component',
        classes: [
          CLASSES['DdrAuth']
        ]
      },
    ],
    api: {},
    slots: [
      {
        item: {
          selector: '[login-header]',
          description: 'login.component.slot.login.header'
        }
      },
      {
        item: {
          selector: '[login-footer]',
          description: 'login.component.slot.login.footer'
        }
      }
    ],
    translations: [
      {
        item: {
          name: 'login.username',
          description: 'login.component.translation.login.username'
        }
      },
      {
        item: {
          name: 'login.placeholder.username',
          description: 'login.component.translation.login.placeholder.username'
        }
      },
      {
        item: {
          name: 'login.password',
          description: 'login.component.translation.login.password'
        }
      },
      {
        item: {
          name: 'login.placeholder.password',
          description: 'login.component.translation.login.placeholder.password'
        }
      },
      {
        item: {
          name: 'login.submit',
          description: 'login.component.translation.login.submit'
        }
      },
      {
        item: {
          name: 'login.forgot.password',
          description: 'login.component.translation.login.forgot.password'
        }
      },
      {
        item: {
          name: 'login.create.user',
          description: 'login.component.translation.login.create.user'
        }
      }
    ],
    styles: [
      {
        item: {
          class: 'ddr-login',
          description: 'login.component.style'
        }
      },
      {
        item: {
          class: 'ddr-login__user-input',
          description: 'login.component.style.user.input'
        }
      },
      {
        item: {
          class: 'ddr-login__input-password',
          description: 'login.component.style.input.password'
        }
      },
      {
        item: {
          class: 'ddr-login__submit-button',
          description: 'login.component.style.submit.button'
        }
      },
      {
        item: {
          class: 'ddr-login__submit-button',
          description: 'login.component.style.submit.button'
        }
      }
    ]
  }

}
