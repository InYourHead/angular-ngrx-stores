import {Component, inject} from '@angular/core';
import {CardSignalStore} from './card.signal-store';
import {Card} from '../card/card/card';
import {AsyncPipe} from '@angular/common';

@Component({
  selector: 'app-card-store',
  imports: [
    Card,
    AsyncPipe
  ],
  templateUrl: './card-store.html',
  styleUrl: './card-store.css'
})
export class CardStore {

  cardSignalStore = inject(CardSignalStore);


}
