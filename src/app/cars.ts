export interface Car {
  id?: string;
  name: string;
  mpg: string;
  cylinders: string;
  horsepower: string;
  weight: string;
  acceleration: string;
  model_year: string;
  origin: string;
}

export type NewCar = Omit<Car, 'id'>;
