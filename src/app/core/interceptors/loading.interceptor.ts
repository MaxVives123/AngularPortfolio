import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { LoadingService } from '../services/loading.service';

/**
 * Interceptor para mostrar indicador de carga durante peticiones HTTP
 */
@Injectable()
export class LoadingInterceptor implements HttpInterceptor {

  constructor(private loadingService: LoadingService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    
    // Incrementar contador de peticiones activas
    this.loadingService.show();
    console.log('⏳ LoadingInterceptor: Petición iniciada');
    
    return next.handle(request).pipe(
      finalize(() => {
        // Decrementar contador al finalizar (éxito o error)
        this.loadingService.hide();
        console.log('✅ LoadingInterceptor: Petición finalizada');
      })
    );
  }
}
