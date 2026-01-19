import { Injectable } from '@angular/core';

/**
 * Servicio para gestión de datos
 * Ejemplo de servicio con estado compartido
 */
@Injectable({
  providedIn: 'root'
})
export class DataService {
  private data: any[] = [
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
    { id: 3, name: 'Item 3' }
  ];

  getData(): any[] {
    return [...this.data];
  }

  addData(item: any): void {
    this.data.push(item);
  }

  removeData(id: number): void {
    this.data = this.data.filter(item => item.id !== id);
  }

  clearData(): void {
    this.data = [];
  }
}
