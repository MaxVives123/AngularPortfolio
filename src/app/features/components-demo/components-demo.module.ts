import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { ComponentsDemoComponent } from './components-demo.component';
import { ParentComponent } from './components/parent/parent.component';
import { ChildComponent } from './components/child/child.component';
import { CounterComponent } from './components/counter/counter.component';
import { UserCardComponent, UserInfoComponent } from './components/user-card/user-card.component';

const routes: Routes = [
  {
    path: '',
    component: ComponentsDemoComponent
  }
];

@NgModule({
  declarations: [
    ComponentsDemoComponent,
    ParentComponent,
    ChildComponent,
    CounterComponent,
    UserCardComponent,
    UserInfoComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild(routes)
  ]
})
export class ComponentsDemoModule { }
