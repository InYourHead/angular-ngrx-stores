import {Component, inject, input, output} from '@angular/core';
import {CardItem} from '../card.model';
import {CurrencyPipe, DatePipe, NgClass} from '@angular/common';
import {Modal} from '../card-edit/modal';

@Component({
  selector: 'app-card',
  imports: [
    CurrencyPipe,
    DatePipe,
    NgClass
  ],
  templateUrl: './card.html',
  styleUrl: './card.css'
})
export class Card {

  modal = inject(Modal);

  card = input.required<CardItem>();

  delete = output<CardItem>();

  edit = output<CardItem>();

  editModal(cardItem: CardItem) {
    this.modal.openEdit(cardItem).subscribe(val => {
      this.edit.emit(val);
    });
  }
}
