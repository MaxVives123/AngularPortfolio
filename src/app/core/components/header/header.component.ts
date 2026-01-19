import { Component } from '@angular/core';

interface MenuItem {
  label: string;
  route: string;
  icon?: string;
}

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  menuOpen = false;

  menuItems: MenuItem[] = [
    { label: 'Inicio', route: '/' },
    { label: 'Portfolio', route: '/portfolio' },
    { label: 'Componentes', route: '/components' },
    { label: 'Directivas', route: '/directives' },
    { label: 'Pipes', route: '/pipes' },
    { label: 'Servicios', route: '/services' },
    { label: 'Routing', route: '/routing' },
    { label: 'Formularios', route: '/forms' },
    { label: 'Estado', route: '/state' },
    { label: 'HTTP', route: '/http' }
  ];

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}
