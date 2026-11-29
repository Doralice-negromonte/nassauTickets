import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';

interface Pass {
  acronym: string;
  passNumber: number;
  ticketNumber: string;
  creationDate: string;
  type: string;
  status?: string;
  guiche?: string;
  durationSeconds?: number;
}

const PASSES_STORAGE_KEY = 'passes';

@Component({
  selector: 'app-atendimento',
  templateUrl: './atendimento.page.html',
  styleUrls: ['./atendimento.page.scss'],
  standalone: false,
})
export class AtendimentoPage implements OnInit {
  senhaAtual: Pass | null = null;
  tempoMedio = '—';
  private changeDetectorRef = inject(ChangeDetectorRef);
  private router = inject(Router);

  ngOnInit() {
    this.carregarDados();
  }

  ionViewWillEnter() {
    this.carregarDados();
    this.changeDetectorRef.detectChanges();
  }

  private carregarDados() {
    const passes = this.lerSenhas();
    this.senhaAtual = passes
      .filter(pass => !pass.status || pass.status.trim().toLowerCase() === 'aguardando')
      .sort((a, b) => this.dataEmissao(a) - this.dataEmissao(b))[0] || null;

    this.tempoMedio = this.calcularTempoMedio(passes, this.senhaAtual?.acronym);
  }

  private lerSenhas(): Pass[] {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem(PASSES_STORAGE_KEY) || '[]');
      return Array.isArray(parsed) ? parsed as Pass[] : [];
    } catch {
      return [];
    }
  }

  private dataEmissao(pass: Pass): number {
    const timestamp = new Date(pass.creationDate).getTime();
    return Number.isNaN(timestamp) ? Number.MAX_SAFE_INTEGER : timestamp;
  }

  private calcularTempoMedio(passes: Pass[], tipo?: string): string {
    if (!tipo) return '—';

    const duracoes = passes
      .filter(pass => pass.acronym === tipo && pass.status === 'Atendida' &&
        typeof pass.durationSeconds === 'number' && pass.durationSeconds >= 0)
      .map(pass => pass.durationSeconds as number);

    if (duracoes.length === 0) return '—';

    const mediaEmMinutos = Math.round(duracoes.reduce((total, duracao) => total + duracao, 0) / duracoes.length / 60);
    return `${mediaEmMinutos} min`;
  }

  get numeroSenha(): string {
    if (!this.senhaAtual) return '';
    return this.senhaAtual.ticketNumber ||
      `${this.senhaAtual.acronym} ${String(this.senhaAtual.passNumber).padStart(3, '0')}`;
  }

  get tipoSenha(): string {
    return this.senhaAtual?.type || this.senhaAtual?.acronym || '';
  }

  async iniciarAtendimento() {
    if (!this.senhaAtual) return;

    localStorage.setItem('beingAssisted', JSON.stringify(this.senhaAtual));
    await this.router.navigateByUrl('/iniciar-atendimento');
  }

  async chamarNovamente() {
    if (!this.senhaAtual) return;

    localStorage.setItem('beingAssisted', JSON.stringify(this.senhaAtual));
    await this.router.navigateByUrl('/chamar-novamente');
  }
}
