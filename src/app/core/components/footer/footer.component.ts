import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  
  socialLinks = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/max-vives-8b1b96158/', icon: 'LinkedIn' },
    { name: 'GitHub', url: 'https://github.com/MaxVives123', icon: 'GitHub' }
  ];
}
