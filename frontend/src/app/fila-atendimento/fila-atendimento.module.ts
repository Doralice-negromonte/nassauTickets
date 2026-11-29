import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { FilaAtendimentoPageRoutingModule } from './fila-atendimento-routing.module';

import { FilaAtendimentoPage } from './fila-atendimento.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FilaAtendimentoPageRoutingModule
  ],
  declarations: [FilaAtendimentoPage]
})
export class FilaAtendimentoPageModule {}
