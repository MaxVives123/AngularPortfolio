import { Component } from '@angular/core';

@Component({
  selector: 'app-directives-demo',
  templateUrl: './directives-demo.component.html',
  styleUrls: ['./directives-demo.component.scss']
})
export class DirectivesDemoComponent {
  items = ['Angular', 'React', 'Vue', 'Svelte'];
  selectedFramework = 'Angular';
  showContent = true;
}
