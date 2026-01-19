import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.scss']
})
export class ChildComponent implements OnChanges {
  @Input() message: string = '';
  @Input() name: string = '';
  @Input() age: number = 0;
  @Input() role: string = '';

  changeCount = 0;

  ngOnChanges(changes: SimpleChanges): void {
    // Este método se ejecuta cada vez que cambia un @Input
    if (changes['message']) {
      this.changeCount++;
      console.log('📥 Nuevo mensaje recibido:', changes['message'].currentValue);
    }
  }
}
