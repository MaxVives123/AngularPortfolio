import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss']
})
export class PortfolioComponent {
  activeSection = 'profile';

  setActiveSection(section: string): void {
    this.activeSection = section;
  }
}
