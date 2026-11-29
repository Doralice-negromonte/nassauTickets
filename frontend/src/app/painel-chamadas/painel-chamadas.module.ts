import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { PainelChamadasPageRoutingModule } from './painel-chamadas-routing.module';

import { PainelChamadasPage } from './painel-chamadas.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PainelChamadasPageRoutingModule
  ],
  declarations: [PainelChamadasPage]
})
export class PainelChamadasPageModule {}
