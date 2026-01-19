import { Component } from '@angular/core';

@Component({
  selector: 'app-pipes-demo',
  templateUrl: './pipes-demo.component.html',
  styleUrls: ['./pipes-demo.component.scss']
})
export class PipesDemoComponent {
  today = new Date();
  price = 1234.56;
  text = 'HOLA MUNDO desde Angular';
  longText = 'Este es un texto muy largo que será truncado usando nuestro pipe personalizado para mostrar solo una parte del contenido';
  
  users = [
    { name: 'Max', role: 'Developer', age: 28 },
    { name: 'Ana', role: 'Designer', age: 25 },
    { name: 'Carlos', role: 'Developer', age: 30 },
    { name: 'Laura', role: 'Manager', age: 32 }
  ];

  searchTerm = '';
}
