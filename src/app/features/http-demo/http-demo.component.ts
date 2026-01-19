import { Component, OnInit } from '@angular/core';
import { ApiService } from './services/api.service';

@Component({
  selector: 'app-http-demo',
  templateUrl: './http-demo.component.html',
  styleUrls: ['./http-demo.component.scss']
})
export class HttpDemoComponent implements OnInit {
  users: any[] = [];
  loading = false;
  error: string | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.error = null;
    
    this.apiService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar usuarios';
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  createUser(): void {
    const newUser = {
      name: 'Nuevo Usuario',
      email: 'nuevo@ejemplo.com',
      role: 'User'
    };

    this.apiService.createUser(newUser).subscribe({
      next: (user) => {
        console.log('Usuario creado:', user);
        this.loadUsers();
      },
      error: (err) => {
        console.error('Error al crear usuario:', err);
      }
    });
  }

  simulateError(): void {
    this.apiService.triggerError().subscribe({
      next: () => {},
      error: (err) => {
        this.error = 'Error simulado capturado por interceptor';
        console.error('Error capturado:', err);
      }
    });
  }
}
