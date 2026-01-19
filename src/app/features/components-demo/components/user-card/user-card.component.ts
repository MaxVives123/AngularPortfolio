import { Component, ViewChild, AfterViewInit } from '@angular/core';

// Componente hijo interno para el ejemplo
@Component({
  selector: 'app-user-info',
  template: `
    <div class="user-info-card">
      <h4>{{ userName }}</h4>
      <p>{{ userEmail }}</p>
      <p class="status" [class.online]="isOnline">
        {{ isOnline ? '🟢 Online' : '⚫ Offline' }}
      </p>
    </div>
  `,
  styles: [`
    .user-info-card {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      text-align: center;
    }
    h4 {
      color: var(--primary-color);
      margin-bottom: 0.5rem;
    }
    .status {
      font-weight: 600;
      margin-top: 0.5rem;
    }
    .status.online {
      color: var(--success-color);
    }
  `]
})
export class UserInfoComponent {
  userName = 'Max Vives';
  userEmail = 'max@ejemplo.com';
  isOnline = false;

  toggleStatus(): void {
    this.isOnline = !this.isOnline;
  }

  updateUser(name: string, email: string): void {
    this.userName = name;
    this.userEmail = email;
  }
}

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  styleUrls: ['./user-card.component.scss']
})
export class UserCardComponent implements AfterViewInit {
  @ViewChild(UserInfoComponent) userInfo!: UserInfoComponent;

  newName = '';
  newEmail = '';
  log: string[] = [];

  ngAfterViewInit(): void {
    this.addLog('✅ ViewChild inicializado correctamente');
    this.addLog(`📋 Usuario inicial: ${this.userInfo.userName}`);
  }

  toggleUserStatus(): void {
    this.userInfo.toggleStatus();
    const status = this.userInfo.isOnline ? 'Online' : 'Offline';
    this.addLog(`🔄 Estado cambiado a: ${status}`);
  }

  updateUserData(): void {
    if (this.newName && this.newEmail) {
      this.userInfo.updateUser(this.newName, this.newEmail);
      this.addLog(`💾 Usuario actualizado: ${this.newName}`);
      this.newName = '';
      this.newEmail = '';
    }
  }

  getUserInfo(): void {
    const info = `Nombre: ${this.userInfo.userName}, Email: ${this.userInfo.userEmail}, Online: ${this.userInfo.isOnline}`;
    this.addLog(`📤 Datos obtenidos: ${info}`);
  }

  private addLog(message: string): void {
    this.log.unshift(`${new Date().toLocaleTimeString()}: ${message}`);
    if (this.log.length > 5) this.log.pop();
  }
}
