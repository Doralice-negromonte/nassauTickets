import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-fila-atendimento',
  templateUrl: './fila-atendimento.page.html',
  styleUrls: ['./fila-atendimento.page.scss'],
  standalone: false,
})
export class FilaAtendimentoPage implements OnInit {
  filtroAtual = 'Todos';

  filaCompleta = [
    { senha: '001', tipo: 'SP', status: 'Aguardando', posicao: '1º', cor: 'danger', corTexto: '#EB445A' },
    { senha: '002', tipo: 'SE', status: 'Aguardando', posicao: '2º', cor: 'primary', corTexto: '#1464C8' },
    { senha: '003', tipo: 'SG', status: 'Aguardando', posicao: '3º', cor: 'success', corTexto: '#2DD36F' },
    { senha: '004', tipo: 'SP', status: 'Aguardando', posicao: '4º', cor: 'danger', corTexto: '#EB445A' },
    { senha: '005', tipo: 'SE', status: 'Aguardando', posicao: '5º', cor: 'primary', corTexto: '#1464C8' },
    { senha: '006', tipo: 'SG', status: 'Aguardando', posicao: '6º', cor: 'success', corTexto: '#2DD36F' },
  ];

  constructor() {}

  ngOnInit() {}

  get filaFiltrada() {
    if (this.filtroAtual === 'Todos') {
      return this.filaCompleta;
    }
    return this.filaCompleta.filter(item => item.tipo === this.filtroAtual);
  }

  selecionarFiltro(tipo: string) {
    this.filtroAtual = tipo;
  }
}