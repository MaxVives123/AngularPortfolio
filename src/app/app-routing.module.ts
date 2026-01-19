import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'portfolio',
    loadChildren: () => import('./features/portfolio/portfolio.module').then(m => m.PortfolioModule)
  },
  {
    path: 'components',
    loadChildren: () => import('./features/components-demo/components-demo.module').then(m => m.ComponentsDemoModule)
  },
  {
    path: 'directives',
    loadChildren: () => import('./features/directives-demo/directives-demo.module').then(m => m.DirectivesDemoModule)
  },
  {
    path: 'pipes',
    loadChildren: () => import('./features/pipes-demo/pipes-demo.module').then(m => m.PipesDemoModule)
  },
  {
    path: 'services',
    loadChildren: () => import('./features/services-demo/services-demo.module').then(m => m.ServicesDemoModule)
  },
  {
    path: 'routing',
    loadChildren: () => import('./features/routing-demo/routing-demo.module').then(m => m.RoutingDemoModule)
  },
  {
    path: 'forms',
    loadChildren: () => import('./features/forms-demo/forms-demo.module').then(m => m.FormsDemoModule)
  },
  {
    path: 'state',
    loadChildren: () => import('./features/state-demo/state-demo.module').then(m => m.StateDemoModule)
  },
  {
    path: 'http',
    loadChildren: () => import('./features/http-demo/http-demo.module').then(m => m.HttpDemoModule)
  },
  {
    path: '**',
    component: NotFoundComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
