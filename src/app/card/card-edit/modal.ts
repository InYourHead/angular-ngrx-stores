import {inject, Injectable} from '@angular/core';
import {CardItem} from '../card.model';
import {Dialog} from '@angular/cdk/dialog';
import {CardEdit} from './card-edit';
import {map, Observable, take} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Modal {

  dialog = inject(Dialog);


  public openEdit(card: CardItem): Observable<CardItem> {
    const dialogRef = this.dialog.open(CardEdit, {
      data: { ...card },
      panelClass: 'custom-dialog-container'
    });

    return dialogRef.closed.pipe(map(v => v as CardItem), take(1));
  }
}
