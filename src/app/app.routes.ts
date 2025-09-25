import { Routes } from '@angular/router';
import {CardStore} from './card-store/card-store';
import {CardEntityStore} from './card-entity-store/card-entity-store';
import {CardComponent} from './card-component-store/card.component';

export const routes: Routes = [
  {path: '', component: CardStore},
  {path: 'signal-store', component: CardStore},
  {path: 'signal-enity-store', component: CardEntityStore},
  {path: 'component-store', component: CardComponent}
];
