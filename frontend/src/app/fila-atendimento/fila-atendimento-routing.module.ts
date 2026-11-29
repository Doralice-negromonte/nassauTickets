import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FilaAtendimentoPage } from './fila-atendimento.page';

const routes: Routes = [
  {
    path: '',
    component: FilaAtendimentoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FilaAtendimentoPageRoutingModule {}
