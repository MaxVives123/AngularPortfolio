import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { StateService } from './services/state.service';

@Component({
  selector: 'app-state-demo',
  templateUrl: './state-demo.component.html',
  styleUrls: ['./state-demo.component.scss']
})
export class StateDemoComponent implements OnInit, OnDestroy {
  counter$ = this.stateService.counter$;
  items$ = this.stateService.items$;
  
  private subscription = new Subscription();

  constructor(private stateService: StateService) {}

  ngOnInit(): void {
    // Suscripción de ejemplo
    this.subscription.add(
      this.stateService.counter$.subscribe(count => {
        console.log('Counter cambió:', count);
      })
    );
  }

  increment(): void {
    this.stateService.incrementCounter();
  }

  decrement(): void {
    this.stateService.decrementCounter();
  }

  reset(): void {
    this.stateService.resetCounter();
  }

  addItem(): void {
    const id = Date.now();
    this.stateService.addItem({ id, name: `Item ${id}`, timestamp: new Date() });
  }

  removeItem(id: number): void {
    this.stateService.removeItem(id);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
