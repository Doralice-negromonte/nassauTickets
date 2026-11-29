import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { IniciarAtendimentoPageRoutingModule } from './iniciar-atendimento-routing.module';

import { IniciarAtendimentoPage } from './iniciar-atendimento.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    IniciarAtendimentoPageRoutingModule
  ],
  declarations: [IniciarAtendimentoPage]
})
export class IniciarAtendimentoPageModule {}
