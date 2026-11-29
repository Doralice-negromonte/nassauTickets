import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ChamarNovamentePage } from './chamar-novamente.page';

const routes: Routes = [
  {
    path: '',
    component: ChamarNovamentePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChamarNovamentePageRoutingModule {}
