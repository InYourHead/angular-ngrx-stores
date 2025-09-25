import {Component, inject} from '@angular/core';
import {Card} from '../card/card/card';
import {CardSignalEntityStore} from './card.entity-signal-store';
import {AsyncPipe} from '@angular/common';

@Component({
  selector: 'app-card-entity-store',
  imports: [
    Card,
    AsyncPipe
  ],
  templateUrl: './card-entity-store.html',
  styleUrl: './card-entity-store.css'
})
export class CardEntityStore {

  cardSignalEntityStore = inject(CardSignalEntityStore);

}
