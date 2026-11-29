import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { ChamarNovamentePageRoutingModule } from './chamar-novamente-routing.module';

import { ChamarNovamentePage } from './chamar-novamente.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ChamarNovamentePageRoutingModule
  ],
  declarations: [ChamarNovamentePage]
})
export class ChamarNovamentePageModule {}
