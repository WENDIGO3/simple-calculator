import { Component, signal } from '@angular/core';
import { Calculator } from './+components/calculator/calculator';

@Component({
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  imports: [Calculator],
})
export class App {
  protected readonly title = signal('mb3MO');
}
