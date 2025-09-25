import { Observable } from 'rxjs';
import {CardItem} from './card.model';
import {Injectable} from '@angular/core';

@Injectable()
export abstract class CardService {

  public abstract getCards(page: Page) : Observable<CardItem[]>;

  public abstract saveCard(card: Partial<CardItem>) : Observable<CardItem>;

  public abstract deleteCard(card: Partial<CardItem>) : Observable<CardItem>;
}

export type Page = {
  page: number;
  size: number;
}
