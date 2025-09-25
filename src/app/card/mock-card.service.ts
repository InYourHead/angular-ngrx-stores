import { Injectable } from '@angular/core';
import {delay, Observable, of, throwError} from 'rxjs';
import { CardItem, CardStatus } from './card.model';
import {CardService} from './card.service';

export type Page = { page: number; size: number };

const STORAGE_KEY = 'mock-cards';
const MIN_ELEMENTS = 20; // define n here

@Injectable({ providedIn: 'root' })
export class MockCardService extends CardService  {

  public override getCards(page: Page = { page: 0, size: 10 }): Observable<CardItem[]> {
    const cards = this.loadCards();
    const start = page.page * page.size;
    const end = start + page.size;
    return of(cards.slice(start, end)).pipe(delay(1000));
  }

  public override saveCard(card: Partial<CardItem>): Observable<CardItem> {
    const cards = this.loadCards();

    if (card.id) {
      // Update
      const idx = cards.findIndex(c => c.id === card.id);
      if (idx === -1) return throwError(() => new Error('Card not found'));

      const updated: CardItem = { ...cards[idx], ...card } as CardItem;
      cards[idx] = updated;
      this.saveCards(cards);
      return of(updated);
    } else {
      // Create new
      const newCard: CardItem = {
        id: Math.random() + '',
        limit: card.limit ?? 1000,
        ownerName: card.ownerName ?? 'Unknown Owner',
        status: card.status ?? CardStatus.INACTIVE,
        expirationDate: card.expirationDate ?? new Date(2027, 0, 1),
      };
      cards.push(newCard);
      this.saveCards(cards);
      return of(newCard);
    }
  }

  public override deleteCard(card: Partial<CardItem>): Observable<CardItem> {
    if (!card.id) return throwError(() => new Error('Card id required for deletion'));

    const cards = this.loadCards();
    const idx = cards.findIndex(c => c.id === card.id);
    if (idx === -1) return throwError(() => new Error('Card not found'));

    const deleted = cards[idx];
    cards.splice(idx, 1);
    this.saveCards(cards);

    return of(deleted);
  }

  private loadCards(): CardItem[] {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    let cards: CardItem[] = raw ? JSON.parse(raw) : [];

    // Ensure at least MIN_ELEMENTS exist
    if (cards.length < MIN_ELEMENTS) {
      cards = [...cards, ...this.generateCards(MIN_ELEMENTS - cards.length)];
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
    }

    // Convert date strings back to Date
    return cards.map(c => ({ ...c, expirationDate: new Date(c.expirationDate) }));
  }

  private saveCards(cards: CardItem[]): void {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  }

  private generateCards(count: number): CardItem[] {
    const cards: CardItem[] = [];
    for (let i = 0; i < count; i++) {
      cards.push({
        id: Math.random() + '',
        limit: Math.floor(Math.random() * 5000) + 1000,
        ownerName: `Owner ${Math.floor((i + 1) * Math.random() * 10)}`,
        status: [CardStatus.ACTIVE, CardStatus.INACTIVE, CardStatus.BLOCKED][i % 3],
        expirationDate: new Date(2027, Math.floor(Math.random() * 12), 1),
      });
    }
    return cards;
  }
}
