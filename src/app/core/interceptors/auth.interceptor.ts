import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * Interceptor para agregar token de autenticación a las peticiones HTTP
 */
@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    
    // Obtener token (en un caso real, desde un servicio de autenticación)
    const token = this.getAuthToken();
    
    // Si existe token, clonar la petición y agregar el header de autorización
    if (token) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      
      console.log('🔐 AuthInterceptor: Token agregado a la petición');
    }
    
    return next.handle(request);
  }

  private getAuthToken(): string | null {
    // En una aplicación real, obtendrías el token desde localStorage o un servicio
    return 'demo-token-123456';
  }
}
