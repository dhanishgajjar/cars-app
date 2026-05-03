import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarsService } from './cars.service';
import { toCSV, downloadFile } from './csv';
import { FIELDS } from './fields';
import { loadState, saveState, type SortDir } from './storage';
import { AddCarForm } from './add-car-form';

@Component({
  selector: 'app-root',
  imports: [AddCarForm, FormsModule],
  template: `
    <div class="govuk-width-container">
      <main class="govuk-main-wrapper" id="main-content" role="main">
        <div class="govuk-grid-row">
          <div class="govuk-grid-column-two-thirds">
            <h1 class="govuk-heading-xl">Cars database</h1>
            <p class="govuk-body-l">Browse, filter and export the catalogue.</p>
          </div>
        </div>

        <div class="govuk-grid-row">
          <div class="govuk-grid-column-two-thirds">
            <div class="govuk-form-group">
              <label class="govuk-label govuk-label--m" for="search">Search by name</label>
              <input
                id="search"
                type="search"
                class="govuk-input"
                [ngModel]="search()"
                (ngModelChange)="search.set($event)"
              />
            </div>

            <div class="govuk-button-group">
              <button
                type="button"
                class="govuk-button"
                data-module="govuk-button"
                (click)="showForm.set(!showForm())"
              >
                {{ showForm() ? 'Cancel' : 'Add new car' }}
              </button>
              <button
                type="button"
                class="govuk-button govuk-button--secondary"
                data-module="govuk-button"
                (click)="download()"
                [disabled]="!visibleCars().length"
              >
                Download CSV
              </button>
            </div>

            @if (showForm()) {
              <app-add-car-form (saved)="showForm.set(false)" />
            }
          </div>
        </div>

        <div class="govuk-grid-row">
          <div class="govuk-grid-column-full">
            <h2 class="govuk-heading-l">Cars list</h2>

            <div class="app-sort-bar">
              <div class="govuk-form-group">
                <label class="govuk-label" for="sortField">Sort by</label>
                <select
                  id="sortField"
                  class="govuk-select"
                  [ngModel]="sortField()"
                  (ngModelChange)="sortField.set($event)"
                >
                  <option value="">— none —</option>
                  @for (f of fields; track f.field) {
                    <option [value]="f.field">{{ f.label }}</option>
                  }
                </select>
              </div>

              <div class="govuk-form-group">
                <label class="govuk-label" for="sortDir">Direction</label>
                <select
                  id="sortDir"
                  class="govuk-select"
                  [ngModel]="sortDir()"
                  (ngModelChange)="sortDir.set($event)"
                  [disabled]="!sortField()"
                >
                  <option value="asc">Ascending</option>
                  <option value="desc">Descending</option>
                </select>
              </div>

              <p class="govuk-body app-sort-bar__count">
                Showing {{ visibleCars().length }} of {{ cars().length }} cars
              </p>
            </div>

            <table class="govuk-table">
              <caption class="govuk-table__caption govuk-visually-hidden">Cars</caption>
              <thead class="govuk-table__head">
                <tr class="govuk-table__row">
                  @for (col of fields; track col.field) {
                    <th scope="col" class="govuk-table__header">{{ col.label }}</th>
                  }
                </tr>
              </thead>
              <tbody class="govuk-table__body">
                @for (car of visibleCars(); track car.id) {
                  <tr class="govuk-table__row">
                    @for (col of fields; track col.field) {
                      <td class="govuk-table__cell">{{ car[col.field] }}</td>
                    }
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class App {
  private carsService = inject(CarsService);
  cars = this.carsService.cars;

  fields = FIELDS;
  search = signal('');
  sortField = signal('');
  sortDir = signal<SortDir>('asc');
  showForm = signal(false);

  visibleCars = computed(() => {
    let list = this.cars();

    const term = this.search().toLowerCase().trim();
    if (term) list = list.filter((c) => c.name.toLowerCase().includes(term));

    const field = this.sortField();
    if (field) {
      const dir = this.sortDir();
      list = [...list].sort((a, b) => {
        const av = a[field];
        const bv = b[field];
        if (av == null || bv == null) return 0;
        if (av < bv) return dir === 'asc' ? -1 : 1;
        if (av > bv) return dir === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return list;
  });

  constructor() {
    const saved = loadState();
    if (saved.search) this.search.set(saved.search);
    if (saved.sortField) this.sortField.set(saved.sortField);
    if (saved.sortDir) this.sortDir.set(saved.sortDir);

    effect(() => {
      saveState({
        search: this.search(),
        sortField: this.sortField(),
        sortDir: this.sortDir(),
      });
    });
  }

  download() {
    const csv = toCSV(this.visibleCars(), this.fields);
    const date = new Date().toISOString().slice(0, 10);
    downloadFile(csv, `cars-${date}.csv`);
  }
}
