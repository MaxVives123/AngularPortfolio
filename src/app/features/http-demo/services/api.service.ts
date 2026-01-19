import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

/**
 * Servicio de API simulada
 * En producción, usaría endpoints reales
 */
@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private mockUsers = [
    { id: 1, name: 'Max Vives', email: 'max@ejemplo.com', role: 'Developer' },
    { id: 2, name: 'Ana García', email: 'ana@ejemplo.com', role: 'Designer' },
    { id: 3, name: 'Carlos López', email: 'carlos@ejemplo.com', role: 'Manager' },
    { id: 4, name: 'Laura Martínez', email: 'laura@ejemplo.com', role: 'Developer' }
  ];

  constructor(private http: HttpClient) {}

  /**
   * Simula petición GET para obtener usuarios
   */
  getUsers(): Observable<any[]> {
    console.log('🌐 GET /api/users');
    // Simula delay de red
    return of(this.mockUsers).pipe(delay(1000));
  }

  /**
   * Simula petición POST para crear usuario
   */
  createUser(user: any): Observable<any> {
    console.log('🌐 POST /api/users', user);
    const newUser = {
      ...user,
      id: this.mockUsers.length + 1
    };
    this.mockUsers.push(newUser);
    return of(newUser).pipe(delay(500));
  }

  /**
   * Simula petición PUT para actualizar usuario
   */
  updateUser(id: number, user: any): Observable<any> {
    console.log(`🌐 PUT /api/users/${id}`, user);
    const index = this.mockUsers.findIndex(u => u.id === id);
    if (index !== -1) {
      this.mockUsers[index] = { ...this.mockUsers[index], ...user };
      return of(this.mockUsers[index]).pipe(delay(500));
    }
    return throwError(() => new Error('Usuario no encontrado'));
  }

  /**
   * Simula petición DELETE para eliminar usuario
   */
  deleteUser(id: number): Observable<void> {
    console.log(`🌐 DELETE /api/users/${id}`);
    this.mockUsers = this.mockUsers.filter(u => u.id !== id);
    return of(void 0).pipe(delay(500));
  }

  /**
   * Simula error para demostrar manejo de errores
   */
  triggerError(): Observable<any> {
    console.log('🌐 Simulando error...');
    return throwError(() => new Error('Error simulado')).pipe(delay(500));
  }
}
