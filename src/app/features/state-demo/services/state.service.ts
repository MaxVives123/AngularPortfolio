import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

interface Item {
  id: number;
  name: string;
  timestamp: Date;
}

/**
 * Servicio de gestión de estado con BehaviorSubject
 * Ejemplo de patrón de estado compartido
 */
@Injectable({
  providedIn: 'root'
})
export class StateService {
  // Estado privado
  private counterSubject = new BehaviorSubject<number>(0);
  private itemsSubject = new BehaviorSubject<Item[]>([]);

  // Observables públicos (solo lectura)
  counter$: Observable<number> = this.counterSubject.asObservable();
  items$: Observable<Item[]> = this.itemsSubject.asObservable();

  // Métodos para modificar el estado del counter
  incrementCounter(): void {
    const currentValue = this.counterSubject.value;
    this.counterSubject.next(currentValue + 1);
  }

  decrementCounter(): void {
    const currentValue = this.counterSubject.value;
    if (currentValue > 0) {
      this.counterSubject.next(currentValue - 1);
    }
  }

  resetCounter(): void {
    this.counterSubject.next(0);
  }

  // Métodos para modificar el estado de items
  addItem(item: Item): void {
    const currentItems = this.itemsSubject.value;
    this.itemsSubject.next([...currentItems, item]);
  }

  removeItem(id: number): void {
    const currentItems = this.itemsSubject.value;
    this.itemsSubject.next(currentItems.filter(item => item.id !== id));
  }

  clearItems(): void {
    this.itemsSubject.next([]);
  }

  // Obtener valor actual sin suscripción
  getCurrentCounter(): number {
    return this.counterSubject.value;
  }

  getCurrentItems(): Item[] {
    return this.itemsSubject.value;
  }
}
