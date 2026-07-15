import { Component } from '@angular/core';
import { ControlConfig } from '@form/types/form.types';
import { FormComponent } from '@form/components/form/form';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { requiredIfValidator } from '@form/validation/validators/required-if.validator';

@Component({
  selector: 'app-root',
  imports: [FormComponent, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  public readonly form = new FormGroup({}, {
    validators: [
      requiredIfValidator({
        targetId: 'comment',
        dependsOnId: 'isAnonymous',
        requiredWhen: (value) => value !== true
      })
    ]
  });
  public readonly controlsConfig: ControlConfig[] = [
    {
      "id": "name",
      "type": "text",
      "label": "Назва опитування",
      "required": true,
      "asyncValidators": ['nameTaken']
    },
    {
      "id": "rating",
      "type": "custom-rating",
      "label": "Ваша оцінка",
      "required": true
    },
    {
      "id": "isAnonymous",
      "type": "checkbox",
      "label": "Анонімно",
      "required": false
    },
    {
      "id": "comment",
      "type": "text",
      "label": "Коментар",
      "required": false
    }
  ];
}
