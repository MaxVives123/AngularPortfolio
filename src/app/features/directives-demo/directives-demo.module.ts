import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { DirectivesDemoComponent } from './directives-demo.component';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { TooltipDirective } from '../../shared/directives/tooltip.directive';

const routes: Routes = [{ path: '', component: DirectivesDemoComponent }];

@NgModule({
  declarations: [DirectivesDemoComponent, HighlightDirective, TooltipDirective],
  imports: [CommonModule, RouterModule.forChild(routes)]
})
export class DirectivesDemoModule { }
