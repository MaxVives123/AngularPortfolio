import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { RoutingDemoComponent } from './routing-demo.component';

const routes: Routes = [{ path: '', component: RoutingDemoComponent }];

@NgModule({
  declarations: [RoutingDemoComponent],
  imports: [CommonModule, RouterModule.forChild(routes)]
})
export class RoutingDemoModule { }
