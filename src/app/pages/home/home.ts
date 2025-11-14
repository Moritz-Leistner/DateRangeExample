import { Component } from '@angular/core';
import { SiFormlyModule } from '@siemens/element-ng/formly';
import { FormGroup } from '@angular/forms';
import { FormlyFieldConfig, FormlyFieldProps } from '@ngx-formly/core';

@Component({
  selector: 'app-home',
  imports: [SiFormlyModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  host: {
    class: 'si-layout-inner'
  }
})
export class Home {
  protected form: FormGroup = new FormGroup({});
  protected fields: FormlyFieldConfig<FormlyFieldProps & { [p: string]: any }>[] = [
    {
      type: 'date-range',
      key: 'dateRange',
      props: { label: 'Select Date Range', startTimeLabel: 'Start', required: true }
    }
  ];
}
