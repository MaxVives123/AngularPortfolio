import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-counter',
  templateUrl: './counter.component.html',
  styleUrls: ['./counter.component.scss']
})
export class CounterComponent {
  counter = 0;
  parentReceivedCount = 0;

  // EventEmitter para emitir eventos al padre
  @Output() counterChanged = new EventEmitter<number>();
  @Output() counterReset = new EventEmitter<void>();

  increment(): void {
    this.counter++;
    this.emitChange();
  }

  decrement(): void {
    if (this.counter > 0) {
      this.counter--;
      this.emitChange();
    }
  }

  reset(): void {
    this.counter = 0;
    this.counterReset.emit();
    console.log('🔄 Evento counterReset emitido');
  }

  private emitChange(): void {
    this.counterChanged.emit(this.counter);
    console.log('📤 Evento counterChanged emitido con valor:', this.counter);
  }

  // Método llamado cuando el padre recibe el evento
  onParentReceived(value: number): void {
    this.parentReceivedCount++;
  }
}
