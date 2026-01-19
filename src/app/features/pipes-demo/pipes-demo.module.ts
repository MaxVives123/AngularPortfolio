import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { PipesDemoComponent } from './pipes-demo.component';
import { FilterPipe } from './pipes/filter.pipe';
import { ExponentialPipe } from './pipes/exponential.pipe';
import { CapitalizePipe } from '../../shared/pipes/capitalize.pipe';
import { TruncatePipe } from '../../shared/pipes/truncate.pipe';

const routes: Routes = [{ path: '', component: PipesDemoComponent }];

@NgModule({
  declarations: [PipesDemoComponent, FilterPipe, ExponentialPipe, CapitalizePipe, TruncatePipe],
  imports: [CommonModule, FormsModule, RouterModule.forChild(routes)]
})
export class PipesDemoModule { }
