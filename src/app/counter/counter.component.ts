import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [CommonModule],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.scss',
})
export class CounterComponent {
  counter: number = 5; //not type Number with capital n
  increment() {
    this.counter++;
  }
  decrement() {
    this.counter--;
  }

  getCounterStatus(): String {
    if (this.counter > 0) return 'positive';
    else if (this.counter === 0) return 'neutral';
    else return 'negative';
  }
}
