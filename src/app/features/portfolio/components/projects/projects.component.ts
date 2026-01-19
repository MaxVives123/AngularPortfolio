import { Component } from '@angular/core';

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  features: string[];
  github?: string;
  status: 'completed' | 'in-progress' | 'planned';
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'Visual Document Editor Platform',
      description: 'Plataforma de editor visual para crear y gestionar documentos digitales con estructuras complejas en Cimkey',
      image: '📄',
      technologies: ['TypeScript', 'Angular', 'Fabric.js', 'JSON'],
      features: [
        'Framework basado en componentes personalizados',
        'Componentes de texto, imágenes, tablas y contenedores',
        'Sistema de serialización/deserialización',
        'Undo/redo history management',
        'Gestión avanzada de layouts y bordes',
        'Interoperabilidad con plataformas externas'
      ],
      status: 'completed',
      github: 'https://github.com/MaxVives123'
    },
    {
      title: 'Next.js Full-Stack Application',
      description: 'Aplicación full-stack moderna con Next.js y Neon Database',
      image: '⚡',
      technologies: ['Next.js', 'TypeScript', 'Neon', 'Server Actions'],
      features: [
        'Edge-friendly APIs',
        'Connection pooling para baja latencia',
        'Flujos de autenticación',
        'Diseño de schemas',
        'Uso de ORM',
        'Validación de datos',
        'Deployment cloud-native'
      ],
      status: 'in-progress',
      github: 'https://github.com/MaxVives123'
    },
    {
      title: 'Angular Portfolio & Demo App',
      description: 'Aplicación de demostración de funcionalidades Angular y portfolio personal',
      image: '🎨',
      technologies: ['Angular 17', 'TypeScript', 'RxJS', 'SCSS'],
      features: [
        'Lazy loading de módulos',
        'Guards y interceptors',
        'Formularios reactivos',
        'Gestión de estado con servicios',
        'Directivas y pipes personalizados',
        'Arquitectura limpia y escalable'
      ],
      status: 'completed',
      github: 'https://github.com/MaxVives123'
    },
    {
      title: 'React Component Library',
      description: 'Biblioteca de componentes reutilizables con React y TypeScript',
      image: '⚛️',
      technologies: ['React.js', 'TypeScript', 'JavaScript'],
      features: [
        'Componentes reutilizables',
        'Clean architecture principles',
        'Performance-oriented design',
        'TypeScript strict mode',
        'Documentación completa'
      ],
      status: 'completed',
      github: 'https://github.com/MaxVives123'
    },
    {
      title: 'REST API & Database Projects',
      description: 'Diversos proyectos de APIs REST con Java y bases de datos SQL',
      image: '🗄️',
      technologies: ['Java', 'SQL', 'REST APIs', 'Databases'],
      features: [
        'Diseño de APIs RESTful',
        'Integración con bases de datos',
        'Validación de datos',
        'Manejo de errores',
        'Documentación de endpoints'
      ],
      status: 'completed',
      github: 'https://github.com/MaxVives123'
    },
    {
      title: 'Más Proyectos en GitHub',
      description: 'Explora mi repositorio completo de proyectos y contribuciones',
      image: '💻',
      technologies: ['TypeScript', 'JavaScript', 'Angular', 'React', 'Next.js'],
      features: [
        'Proyectos de aprendizaje continuo',
        'Exploraciones técnicas',
        'Contribuciones open source',
        'Experimentos con nuevas tecnologías'
      ],
      status: 'in-progress',
      github: 'https://github.com/MaxVives123'
    }
  ];

  getStatusBadgeClass(status: string): string {
    const classes: { [key: string]: string } = {
      'completed': 'status-completed',
      'in-progress': 'status-progress',
      'planned': 'status-planned'
    };
    return classes[status] || '';
  }

  getStatusText(status: string): string {
    const texts: { [key: string]: string } = {
      'completed': 'Completado',
      'in-progress': 'En Progreso',
      'planned': 'Planificado'
    };
    return texts[status] || status;
  }
}
