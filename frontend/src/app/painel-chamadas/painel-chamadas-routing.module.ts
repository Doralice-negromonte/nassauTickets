import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PainelChamadasPage } from './painel-chamadas.page';

const routes: Routes = [
  {
    path: '',
    component: PainelChamadasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PainelChamadasPageRoutingModule {}
