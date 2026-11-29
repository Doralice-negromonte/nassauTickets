import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';

interface Pass {
  acronym: string;
  passNumber: number;
  ticketNumber: string;
  creationDate: string;
  type: string;
  status?: string;
}

interface QueueItem {
  senha: string;
  tipo: string;
  status: string;
  posicao: string;
  cor: 'danger' | 'primary' | 'success';
  corTexto: string;
}

const PASSES_STORAGE_KEY = 'passes';

@Component({
  selector: 'app-fila-atendimento',
  templateUrl: './fila-atendimento.page.html',
  styleUrls: ['./fila-atendimento.page.scss'],
  standalone: false,
})
export class FilaAtendimentoPage implements OnInit {
  filtroAtual = 'Todos';
  filaCompleta: QueueItem[] = [];
  private changeDetectorRef = inject(ChangeDetectorRef);

  ngOnInit() {
    this.carregarFila();
  }

  ionViewWillEnter() {
    this.carregarFila();
    this.changeDetectorRef.detectChanges();
  }

  private carregarFila() {
    const passesJson = localStorage.getItem(PASSES_STORAGE_KEY);
    if (!passesJson) {
      this.filaCompleta = [];
      return;
    }

    try {
      const passes: Pass[] = JSON.parse(passesJson);
      if (!Array.isArray(passes)) {
        this.filaCompleta = [];
        return;
      }

      const waitingPasses = passes
        .filter(pass => {
          const createdAt = new Date(pass.creationDate);
          return !Number.isNaN(createdAt.getTime()) &&
            (!pass.status || pass.status === 'Aguardando');
        })
        .sort((a, b) => new Date(a.creationDate).getTime() - new Date(b.creationDate).getTime());

      this.filaCompleta = waitingPasses.map((pass, index) => {
        const colors = this.getCores(pass.acronym);
        return {
          senha: String(pass.passNumber).padStart(3, '0'),
          tipo: pass.acronym,
          status: pass.status || 'Aguardando',
          posicao: `${index + 1}º`,
          ...colors,
        };
      });
    } catch {
      this.filaCompleta = [];
    }
  }

  private getCores(tipo: string): Pick<QueueItem, 'cor' | 'corTexto'> {
    switch (tipo) {
      case 'SP':
        return { cor: 'danger', corTexto: '#EB445A' };
      case 'SE':
        return { cor: 'primary', corTexto: '#1464C8' };
      default:
        return { cor: 'success', corTexto: '#2DD36F' };
    }
  }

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
