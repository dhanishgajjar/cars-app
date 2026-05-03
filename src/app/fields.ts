export interface Field {
  field: string;
  label: string;
  type: 'text' | 'number';
}

export const FIELDS: Field[] = [
  { field: 'name', label: 'Name', type: 'text' },
  { field: 'mpg', label: 'MPG', type: 'number' },
  { field: 'cylinders', label: 'Cylinders', type: 'number' },
  { field: 'displacement', label: 'Displacement', type: 'number' },
  { field: 'horsepower', label: 'Horsepower', type: 'number' },
  { field: 'weight', label: 'Weight', type: 'number' },
  { field: 'acceleration', label: 'Acceleration', type: 'number' },
  { field: 'model_year', label: 'Year', type: 'number' },
  { field: 'origin', label: 'Origin', type: 'text' },
];
