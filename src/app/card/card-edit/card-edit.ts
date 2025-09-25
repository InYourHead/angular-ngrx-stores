import {Component, Inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {DIALOG_DATA, DialogRef} from '@angular/cdk/dialog';
import {CardItem} from '../card.model';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-card-edit',
  imports: [
    FormsModule,
    DatePipe
  ],
  templateUrl: './card-edit.html',
  styleUrl: './card-edit.css'
})
export class CardEdit {
  statuses = ['ACTIVE', 'INACTIVE', 'BLOCKED'];

  constructor(private readonly dialogRef: DialogRef<CardItem>,
              @Inject(DIALOG_DATA) public data: CardItem) {}

  close() {
    this.dialogRef.close();
  }

  save() {
    this.dialogRef.close(this.data);
  }

}
