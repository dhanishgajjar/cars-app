export interface Car {
  id?: string;
  name: string;
  mpg: string;
  cylinders: string;
  displacement: string;
  horsepower: string;
  weight: string;
  acceleration: string;
  model_year: string;
  origin: string;
  [key: string]: string | undefined;
}

export type NewCar = Omit<Car, 'id'>;
