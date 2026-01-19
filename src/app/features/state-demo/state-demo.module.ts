import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { StateDemoComponent } from './state-demo.component';

const routes: Routes = [{ path: '', component: StateDemoComponent }];

@NgModule({
  declarations: [StateDemoComponent],
  imports: [CommonModule, RouterModule.forChild(routes)]
})
export class StateDemoModule { }
