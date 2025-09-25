import {
  getState,
  patchState,
  signalStore, signalStoreFeature,
  withComputed,
  withHooks,
  withMethods,
  withProps,
  withState
} from '@ngrx/signals';
import {toObservable} from '@angular/core/rxjs-interop';
import {computed, effect, inject} from '@angular/core';
import {MockCardService} from '../card/mock-card.service';
import {CardItem} from '../card/card.model';
import {take} from 'rxjs';
import {addEntities, removeEntity, SelectEntityId, upsertEntity, withEntities} from '@ngrx/signals/entities';
import {Page} from '../card/card.service';

const selectId: SelectEntityId<CardItem> = (card) => card.id;

export type LoadingState = {
  isLoading: boolean;
};

export type PageState = {
  page: Page;
};

export function withPage() {
  return signalStoreFeature(
    withState<PageState>({page: {page: 0, size: 5}})
  );
}

export function withLoadingStatus() {
  return signalStoreFeature(
    withState<LoadingState>({isLoading: false})
  );
}

export const CardSignalEntityStore = signalStore(
  {providedIn: 'root'},
  withEntities<CardItem>(),
  withLoadingStatus(),
  withPage(),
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
      return store.ids().find((id) => id === card.id) !== undefined;
    },
    loaded(): void {
      patchState(store, () => ({ isLoading: false }));
    },
    load(): void {
      patchState(store, () => ({isLoading: true}))
      cardService.getCards(store.page()).pipe(
        take(1)).subscribe(
        val => {

          const newCards = val.filter(v => !this.exists(v));

          patchState(store, addEntities(newCards, {selectId}));
          this.loaded();
        }
      )
    },
    loadMore(): void {
      patchState(store, (state) => (
        {page: {page: state.page.page + 1, size: state.page.size}}
      ));
      this.load();
    },
    save(card: CardItem): void {
      cardService.saveCard(card).pipe(take(1))
        .subscribe(val => {
          patchState(store, upsertEntity(val));
        })
    },
    delete(card: CardItem): void {
      cardService.deleteCard(card).pipe(take(1))
        .subscribe(val => {
          patchState(store, removeEntity(card.id));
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
    onDestroy: () => {
      console.info("CardSignalStore destroyed")
    }
  }))
);
