import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent {
  profile = {
    name: 'Max Vives',
    title: 'Software Engineer',
    location: 'Barcelona, Cataluña, España',
    email: 'contacto@ejemplo.com',
    linkedin: 'https://www.linkedin.com/in/max-vives-8b1b96158/',
    github: 'https://github.com/MaxVives123',
    summary: `Mid-level Software Engineer focused on building scalable, intuitive, and high-quality web applications. 
              I work primarily with TypeScript, JavaScript, Angular, and React, applying clean architecture principles, 
              reusable component design, and performance-oriented development.
              
              Beyond my professional experience, I'm actively expanding my full-stack skills through personal projects. 
              One of them is a Next.js application using Neon as the database layer, where I work with modern backend 
              patterns such as server actions, edge-friendly APIs, and connection pooling for efficient, low-latency queries.
              
              My background also includes experience with Java, REST APIs, databases, and UI/UX fundamentals, giving me a 
              solid end-to-end view of how robust, maintainable software is built—from data structures and API integration 
              to interactive frontends.
              
              I bring a curious, analytical mindset and enjoy exploring how AI, data, and modern interface patterns can 
              elevate digital products. I'm motivated by solving complex problems, improving developer experience, and 
              contributing to scalable architectures that stand the test of time.`
  };
}
