import { FieldType, FieldTypeConfig, FormlyModule } from '@ngx-formly/core';
import {Component} from "@angular/core";
import {SiDateRangeComponent} from "@siemens/element-ng/datepicker";
import {ReactiveFormsModule} from "@angular/forms";

@Component({
  selector: 'app-formly-date-range',
  template: `
    <si-date-range [formControl]="formControl" [formlyAttributes]="field" [required]="true" [siDatepickerConfig]="{}">
    </si-date-range>
  `,
  imports: [SiDateRangeComponent, FormlyModule, ReactiveFormsModule]
})
export class FormlyDateRangeComponent extends FieldType<FieldTypeConfig> {}
