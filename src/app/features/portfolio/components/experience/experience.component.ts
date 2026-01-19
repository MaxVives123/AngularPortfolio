import { Component } from '@angular/core';

interface Experience {
  company: string;
  position: string;
  period: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent {
  experiences: Experience[] = [
    {
      company: 'Cimkey',
      position: 'Software Engineer',
      period: 'Agosto 2024 - Actualidad',
      description: 'Desarrollo y mantenimiento de plataforma de editor visual para crear y gestionar documentos digitales con estructuras complejas',
      achievements: [
        'Lideré el desarrollo de un nuevo framework basado en componentes',
        'Diseñé e implementé componentes personalizados (texto, imágenes, tablas, contenedores) usando TypeScript, Angular y Fabric.js',
        'Desarrollé lógica de serialización y deserialización para almacenar, cargar y versionar estados de documentos',
        'Construí un sistema estructurado de DataTypes para encapsular atributos (fuentes, bordes, colores, alineación)',
        'Implementé funcionalidades avanzadas: undo/redo, alineación, gestión de padding y unificación de bordes para layouts complejos',
        'Trabajé con transformación de datos basada en JSON para interoperabilidad con plataformas y herramientas externas'
      ],
      technologies: ['TypeScript', 'JavaScript', 'Angular', 'Fabric.js', 'JSON']
    },
    {
      company: 'Capgemini',
      position: 'Ingeniero de Software Júnior',
      period: 'Septiembre 2023 - Abril 2024',
      description: 'Desarrollo de software en la industria de infraestructura de software',
      achievements: [
        'Participé en proyectos de desarrollo de software empresarial',
        'Trabajé con infraestructura de software y sistemas escalables',
        'Colaboré con equipos multidisciplinarios en ambiente híbrido',
        'Apliqué buenas prácticas de desarrollo y arquitectura limpia'
      ],
      technologies: ['JavaScript', 'TypeScript', 'Angular', 'Infraestructura de Software']
    },
    {
      company: 'TAM-RH',
      position: 'Software Tester',
      period: 'Julio 2022 - Julio 2023',
      description: 'Testing de software y gestión de bases de datos',
      achievements: [
        'Realicé pruebas de software exhaustivas para garantizar calidad',
        'Trabajé con bases de datos y verificación de integridad de datos',
        'Documenté casos de prueba y reporté bugs de manera efectiva',
        'Colaboré estrechamente con el equipo de desarrollo'
      ],
      technologies: ['SQL', 'Bases de Datos', 'Testing', 'QA']
    }
  ];
}
