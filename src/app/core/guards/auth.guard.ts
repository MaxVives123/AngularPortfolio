import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Observable } from 'rxjs';

/**
 * Guard de ejemplo para demostración
 * En una aplicación real, verificaría si el usuario está autenticado
 */
@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  
  constructor(private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    
    // Simulación de verificación de autenticación
    const isAuthenticated = this.checkAuthentication();
    
    if (!isAuthenticated) {
      console.log('⛔ AuthGuard: Acceso denegado, redirigiendo...');
      this.router.navigate(['/']);
      return false;
    }
    
    console.log('✅ AuthGuard: Acceso permitido');
    return true;
  }

  private checkAuthentication(): boolean {
    // En una aplicación real, verificarías el token de autenticación
    // Por ahora, siempre retorna true para demostración
    return true;
  }
}
