import { Component, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CarsService } from './cars.service';
import { FIELDS } from './fields';

const NUMBER_PATTERN = /^-?\d+(\.\d+)?$/;

@Component({
  selector: 'app-add-car-form',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()" class="app-form">
      <h2 class="govuk-heading-m">Add a new car</h2>

      @if (submitError()) {
        <div class="govuk-error-summary" data-module="govuk-error-summary" role="alert">
          <h2 class="govuk-error-summary__title">There is a problem</h2>
          <div class="govuk-error-summary__body">
            <p class="govuk-body">{{ submitError() }}</p>
          </div>
        </div>
      }

      <div class="govuk-grid-row">
        @for (f of fields; track f.field) {
          @let c = form.controls[f.field];
          @let invalid = c.touched && c.invalid;
          <div class="govuk-grid-column-one-third">
            <div class="govuk-form-group" [class.govuk-form-group--error]="invalid">
              <label class="govuk-label" [for]="'add-' + f.field">{{ f.label }}</label>
              @if (invalid) {
                <p class="govuk-error-message">
                  <span class="govuk-visually-hidden">Error:</span>
                  @if (c.errors?.['required']) {
                    {{ f.label }} is required
                  } @else if (c.errors?.['pattern']) {
                    {{ f.label }} must be a number
                  }
                </p>
              }
              <input
                [id]="'add-' + f.field"
                class="govuk-input"
                [class.govuk-input--error]="invalid"
                [type]="f.type"
                [formControlName]="f.field"
              />
            </div>
          </div>
        }
      </div>

      <button
        type="submit"
        class="govuk-button"
        data-module="govuk-button"
        [disabled]="submitting()"
      >
        {{ submitting() ? 'Adding…' : 'Add car' }}
      </button>
    </form>
  `,
})
export class AddCarForm {
  private fb = inject(FormBuilder);
  private carsService = inject(CarsService);

  saved = output<void>();
  fields = FIELDS;
  submitting = signal(false);
  submitError = signal('');

  form = this.fb.group(
    Object.fromEntries(
      FIELDS.map((f) => [
        f.field,
        ['', f.type === 'number'
          ? [Validators.required, Validators.pattern(NUMBER_PATTERN)]
          : [Validators.required]],
      ]),
    ),
  );

  async submit() {
    this.submitError.set('');

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const car: any = { ...raw };
    for (const f of FIELDS) {
      if (f.type === 'number') car[f.field] = Number(raw[f.field]);
    }

    this.submitting.set(true);
    try {
      await this.carsService.addCar(car);
      this.form.reset();
      this.saved.emit();
    } catch (err) {
      this.submitError.set('Could not save. Check your connection and try again.');
      console.error(err);
    } finally {
      this.submitting.set(false);
    }
  }
}
