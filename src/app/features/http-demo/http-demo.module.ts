import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { HttpDemoComponent } from './http-demo.component';

const routes: Routes = [{ path: '', component: HttpDemoComponent }];

@NgModule({
  declarations: [HttpDemoComponent],
  imports: [CommonModule, RouterModule.forChild(routes)]
})
export class HttpDemoModule { }
