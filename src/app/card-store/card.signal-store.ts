import {CardItem} from '../card/card.model';
import {
  getState,
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withProps,
  withState
} from '@ngrx/signals';
import {toObservable} from '@angular/core/rxjs-interop';
import {Page} from '../card/card.service';
import {computed, effect, inject} from '@angular/core';
import {take} from 'rxjs';
import {MockCardService} from '../card/mock-card.service';

type CardState = {
  cards: CardItem[];
  page: Page;
  isLoading: boolean;
};

export const CardSignalStore = signalStore(
  {providedIn: 'root'},
  withState<CardState>({
    cards: [],
    isLoading: false,
    page: {page: 0, size: 5},
  }),
  withProps(({isLoading}) => ({
    isLoading$: toObservable(isLoading),
  })),
  withComputed((store) => ({
    hasMore: computed<boolean>(() => {
      return store.page().page < 5;
    })
  })),
  withMethods((store, cardService = inject(MockCardService)) => ({

    exists(card: CardItem): boolean {
      return store.cards().find((c) => c.id === card.id) !== undefined;
    },

    loaded(): void {
        patchState(store, (state) => ({ isLoading: false }));
    },

    load() : void {
      patchState(store, () => ({isLoading: true}))
      cardService.getCards(store.page()).pipe(
        take(1)).subscribe(
        val => {

          const newCards = val.filter(v => !this.exists(v));

          patchState(store, (state) => ({ cards: [... state.cards, ...newCards] }));
          this.loaded();
        }
      )
    },
    loadMore() : void {
      patchState(store, (state) => (
        {page: {page: state.page.page + 1, size: state.page.size}}
      ));
      this.load();
    },
    save(card: CardItem): void {
      cardService.saveCard(card).pipe(take(1))
        .subscribe(val => {
          patchState(store, (state) => ({cards: state.cards.map(c => {
            if(c.id === val.id) {
              return val;
            }
            return c;
            })}))
        })
    },
    delete(card: CardItem): void {
      cardService.deleteCard(card).pipe(take(1))
        .subscribe(val => {
          patchState(store, (state) => ({cards: state.cards.filter(c => c.id !== card.id)}));
        })
    }

  })),
  withHooks(store => ({
    onInit: () => {
      console.info("CardSignalStore created!")
      store.load();

      effect(() => {
        let state = getState(store);
        console.debug("CardSignalStore state changed", state);
      });

    },
    onDestroy:() => {
      console.info("CardSignalStore destroyed")
    }
  }))
);
