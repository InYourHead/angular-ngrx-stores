import {Component, inject} from '@angular/core';
import {AsyncPipe} from '@angular/common';
import {CardComponentStore} from './card.component.store';
import {Card} from '../card/card/card';

@Component({
  selector: 'app-card-component-store',
  imports: [
    AsyncPipe,
    Card
  ],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css'
})
export class CardComponent {

  cardComponentStore = inject(CardComponentStore)

}
