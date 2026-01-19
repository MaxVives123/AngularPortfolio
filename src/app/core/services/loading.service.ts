import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

/**
 * Servicio para gestionar el estado de carga de la aplicación
 */
@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private requestCount = 0;

  /**
   * Observable del estado de carga
   */
  loading$: Observable<boolean> = this.loadingSubject.asObservable();

  /**
   * Mostrar indicador de carga
   */
  show(): void {
    this.requestCount++;
    this.loadingSubject.next(true);
  }

  /**
   * Ocultar indicador de carga
   */
  hide(): void {
    this.requestCount--;
    
    if (this.requestCount <= 0) {
      this.requestCount = 0;
      this.loadingSubject.next(false);
    }
  }

  /**
   * Obtener estado actual de carga
   */
  isLoading(): boolean {
    return this.loadingSubject.value;
  }
}
