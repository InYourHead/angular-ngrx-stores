import {ComponentStore} from '@ngrx/component-store';
import {CardItem} from '../card/card.model';
import {Page} from '../card/card.service';
import {Injectable} from '@angular/core';
import {mergeMap, Observable, take, tap} from 'rxjs';
import {MockCardService} from '../card/mock-card.service';

export interface CardsState {
  cards: CardItem[];
  page: Page,
  isLoading: boolean,
}

@Injectable({providedIn: 'root'})
export class CardComponentStore extends ComponentStore<CardsState> {

  constructor(private readonly cardService: MockCardService) {
    super({
      cards: [],
      page: {page:0, size: 5},
      isLoading: false,
    });

    this.load();
  }

  readonly cards$: Observable<CardItem[]> = this.select(state => state.cards);

  readonly isLoading$ = this.select(state => state.isLoading);

  readonly page$ = this.select(state => state.page);

  readonly hasMore$ = this.select(state => state.page.page < 5);

  modifyCard(card: CardItem, cards: CardItem[]): CardItem[] {
    return cards.map(c => {
      if(c.id === card.id) {
        return card
      }
      return c;
    });
  }

  exists(card: CardItem, cards: CardItem[]): boolean {
    return cards.find(c => c.id === card.id) !== undefined;
  }

  readonly save: (card: CardItem) => void = this.updater((state, card: CardItem) => ({... state, cards: this.modifyCard(card, state.cards)}));

  readonly delete: (card: CardItem) => void = this.updater((state, card: CardItem) => ({... state, cards: state.cards.filter(c => c.id !== card.id) }));

  loading(): void {
    this.setState((state) => ({...state, isLoading: true}))
  }

  loaded(): void {
    this.setState((state) => ({...state, isLoading: false}));
  }

  load(): void {
    this.page$.pipe(take(1), tap(() => this.loading()), mergeMap(p => this.cardService.getCards(p))).subscribe(cards => {

      this.cards$.pipe(take(1)).subscribe(oldCards => {
        const newCards = cards.filter(v => !this.exists(v, oldCards));

        this.setState((state) => ({
          ...state,
          cards: [... state.cards, ...newCards]}));
        this.loaded();
      })
    })
  }

  loadMore() : void {
    this.setState((state) => ({
      ...state,
    page: {page: state.page.page + 1, size: state.page.size}}));
    this.load();
  }

}
