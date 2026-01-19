import { Injectable } from '@angular/core';

/**
 * Servicio singleton para logging
 * Ejemplo de servicio con providedIn: 'root'
 */
@Injectable({
  providedIn: 'root'
})
export class LoggerService {
  private logs: string[] = [];

  log(message: string): void {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = `[${timestamp}] ${message}`;
    this.logs.unshift(logEntry);
    console.log(logEntry);
    
    // Limitar a 50 logs
    if (this.logs.length > 50) {
      this.logs.pop();
    }
  }

  getLogs(): string[] {
    return [...this.logs];
  }

  clear(): void {
    this.logs = [];
    console.clear();
  }
}
