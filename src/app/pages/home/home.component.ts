import { Component } from '@angular/core';

interface Feature {
  title: string;
  description: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  
  features: Feature[] = [
    {
      title: 'Componentes',
      description: 'Comunicación entre componentes con Input, Output, ViewChild y más',
      route: '/components',
      icon: '🧩'
    },
    {
      title: 'Directivas',
      description: 'Directivas estructurales y de atributo personalizadas',
      route: '/directives',
      icon: '✨'
    },
    {
      title: 'Pipes',
      description: 'Pipes built-in y personalizados para transformar datos',
      route: '/pipes',
      icon: '🔄'
    },
    {
      title: 'Servicios',
      description: 'Inyección de dependencias y patrones de servicios',
      route: '/services',
      icon: '⚙️'
    },
    {
      title: 'Routing',
      description: 'Navegación, lazy loading, guards y resolvers',
      route: '/routing',
      icon: '🗺️'
    },
    {
      title: 'Formularios',
      description: 'Template-driven y Reactive Forms con validaciones',
      route: '/forms',
      icon: '📝'
    },
    {
      title: 'Estado',
      description: 'Gestión de estado con servicios y RxJS',
      route: '/state',
      icon: '📊'
    },
    {
      title: 'HTTP',
      description: 'Consumo de APIs, HttpClient e interceptors',
      route: '/http',
      icon: '🌐'
    },
    {
      title: 'Portfolio',
      description: 'Mi información profesional, proyectos y habilidades',
      route: '/portfolio',
      icon: '👤'
    }
  ];
}
