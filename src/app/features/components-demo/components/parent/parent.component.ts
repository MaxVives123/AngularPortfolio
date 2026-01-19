import { Component } from '@angular/core';

@Component({
  selector: 'app-parent',
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.scss']
})
export class ParentComponent {
  parentMessage = 'Hola desde el componente Padre! 👋';
  userName = 'Max Vives';
  userAge = 28;
  userRole = 'Developer';

  updateMessage(): void {
    const messages = [
      '¡Datos actualizados desde el padre! 🎉',
      '¡Nuevo mensaje del componente padre! 📨',
      '¡Comunicación padre-hijo funcionando! ✅',
      'Hola desde el componente Padre! 👋'
    ];
    const randomIndex = Math.floor(Math.random() * messages.length);
    this.parentMessage = messages[randomIndex];
  }
}
