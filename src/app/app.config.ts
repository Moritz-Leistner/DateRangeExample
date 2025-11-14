import { HttpClient, provideHttpClient, withFetch } from '@angular/common/http';
import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withHashLocation } from '@angular/router';
import { provideTranslateService, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { provideNgxTranslateForElement } from '@siemens/element-translate-ng/ngx-translate';

import { routes } from './app.routes';
import { SiFormlyModule } from '@siemens/element-ng/formly';
import { FormlyDateRangeComponent } from './formly-date-range.component';

export const createTranslateLoader = (http: HttpClient) =>
  new TranslateHttpLoader(http, 'assets/i18n/', '.json');

export const appConfig: ApplicationConfig = {
  providers: [
    provideAnimations(),
    provideHttpClient(withFetch()),
    provideRouter(routes, withHashLocation()),
    provideNgxTranslateForElement(),
    provideTranslateService({
      loader: {
        provide: TranslateLoader,
        useFactory: createTranslateLoader,
        deps: [HttpClient]
      }
    }),
    importProvidersFrom(
      SiFormlyModule.forRoot({
        types: [
          { name: 'date-range', component: FormlyDateRangeComponent, wrappers: ['form-field'] }
        ],
        validationMessages: [
          { name: 'required', message: 'Required' }
        ]
      })
    )
  ]
};
