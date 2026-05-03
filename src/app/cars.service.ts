import { Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Firestore, collection, collectionData, addDoc } from '@angular/fire/firestore';
import type { Car, NewCar } from './car';

@Injectable({ providedIn: 'root' })
export class CarsService {
  private firestore = inject(Firestore);
  private carsRef = collection(this.firestore, 'cars');

  cars = toSignal(collectionData(this.carsRef, { idField: 'id' }), {
    initialValue: [] as Car[],
  });

  addCar(car: NewCar) {
    return addDoc(this.carsRef, car);
  }
}
