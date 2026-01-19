import { Component } from '@angular/core';

interface Skill {
  name: string;
  level: number;
  category: string;
}

interface SkillCategory {
  name: string;
  icon: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  skillCategories: SkillCategory[] = [
    {
      name: 'Frontend',
      icon: '🎨',
      skills: [
        { name: 'Angular', level: 90, category: 'Frontend' },
        { name: 'React.js', level: 85, category: 'Frontend' },
        { name: 'TypeScript', level: 95, category: 'Frontend' },
        { name: 'JavaScript', level: 95, category: 'Frontend' },
        { name: 'Next.js', level: 85, category: 'Frontend' },
        { name: 'HTML5', level: 90, category: 'Frontend' },
        { name: 'CSS3 / SCSS', level: 85, category: 'Frontend' },
        { name: 'Fabric.js', level: 80, category: 'Frontend' }
      ]
    },
    {
      name: 'Backend & Bases de Datos',
      icon: '⚙️',
      skills: [
        { name: 'SQL', level: 85, category: 'Backend' },
        { name: 'REST APIs', level: 85, category: 'Backend' },
        { name: 'Java', level: 75, category: 'Backend' },
        { name: 'Node.js', level: 80, category: 'Backend' },
        { name: 'Neon Database', level: 75, category: 'Backend' },
        { name: 'Server Actions', level: 75, category: 'Backend' }
      ]
    },
    {
      name: 'Arquitectura & Patrones',
      icon: '🏗️',
      skills: [
        { name: 'Clean Architecture', level: 85, category: 'Architecture' },
        { name: 'Component Design', level: 90, category: 'Architecture' },
        { name: 'Performance Optimization', level: 80, category: 'Architecture' },
        { name: 'Design Patterns', level: 80, category: 'Architecture' },
        { name: 'Scalable Systems', level: 80, category: 'Architecture' }
      ]
    },
    {
      name: 'Herramientas y Otros',
      icon: '🛠️',
      skills: [
        { name: 'Git', level: 90, category: 'Tools' },
        { name: 'UiPath', level: 75, category: 'Tools' },
        { name: 'UI/UX Fundamentals', level: 80, category: 'Tools' },
        { name: 'Testing & QA', level: 80, category: 'Tools' },
        { name: 'JSON Data Transform', level: 85, category: 'Tools' },
        { name: 'ORM Usage', level: 75, category: 'Tools' }
      ]
    }
  ];

  getSkillLevelClass(level: number): string {
    if (level >= 90) return 'expert';
    if (level >= 75) return 'advanced';
    if (level >= 60) return 'intermediate';
    return 'beginner';
  }
}
