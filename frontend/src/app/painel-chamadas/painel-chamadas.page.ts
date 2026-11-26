import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-painel-chamadas',
  templateUrl: './painel-chamadas.page.html',
  styleUrls: ['./painel-chamadas.page.scss'],
  standalone: false,
})
export class PainelChamadasPage implements OnInit {
  ultimasSenhas = [
    { numero: '005', guiche: 'Guichê 2', horario: '09:38', cor: 'primary', corTexto: '#1464C8' },
    { numero: '004', guiche: 'Guichê 1', horario: '09:36', cor: 'success', corTexto: '#2DD36F' },
    { numero: '003', guiche: 'Guichê 1', horario: '09:32', cor: 'danger', corTexto: '#EB445A' },
    { numero: '002', guiche: 'Guichê 2', horario: '09:28', cor: 'primary', corTexto: '#1464C8' },
    { numero: '001', guiche: 'Guichê 1', horario: '09:25', cor: 'success', corTexto: '#2DD36F' },
  ];

  constructor() {}

  ngOnInit() {}
}