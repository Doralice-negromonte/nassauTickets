import { Component } from '@angular/core';

interface Pass {
  acronym: string;
  passNumber: number;
  ticketNumber: string;
  creationDate: string;
  type: string;
  status: string;
}

const PASSES_STORAGE_KEY = 'passes';
const MOCK_PASSES_SEEDED_KEY = 'mockPassesSeeded';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: false,
})
export class InicioPage {
  private readonly mockTypes = [
    { acronym: 'SP', type: 'Prioritária' },
    { acronym: 'SE', type: 'Retirada de Exames' },
    { acronym: 'SG', type: 'Geral' },
    { acronym: 'SP', type: 'Prioritária' },
    { acronym: 'SE', type: 'Retirada de Exames' },
    { acronym: 'SG', type: 'Geral' },
    { acronym: 'SP', type: 'Prioritária' },
    { acronym: 'SE', type: 'Retirada de Exames' },
    { acronym: 'SG', type: 'Geral' },
    { acronym: 'SP', type: 'Prioritária' },
  ];

  ionViewWillEnter() {
    this.criarSenhasMockadas();
  }

  private criarSenhasMockadas() {
    if (localStorage.getItem(MOCK_PASSES_SEEDED_KEY) === 'true') return;

    let passes: Pass[];
    try {
      const savedPasses: unknown = JSON.parse(localStorage.getItem(PASSES_STORAGE_KEY) || '[]');
      passes = Array.isArray(savedPasses)
        ? (savedPasses as Array<Pass & { isMock?: boolean }>).filter(pass => pass.isMock !== true)
        : [];
    } catch {
      passes = [];
    }

    let nextPassNumber = passes.reduce(
      (max, pass) => Math.max(max, Number(pass.passNumber) || 0),
      0
    ) + 1;
    const enteredAt = new Date();
    enteredAt.setDate(enteredAt.getDate() - 1);

    this.mockTypes.forEach((mock, index) => {
      const passNumber = nextPassNumber++;
      passes.push({
        acronym: mock.acronym,
        passNumber,
        ticketNumber: `${mock.acronym} ${String(passNumber).padStart(3, '0')}`,
        creationDate: new Date(enteredAt.getTime() + index * 1000).toISOString(),
        type: mock.type,
        status: 'Aguardando',
      });
    });

    localStorage.setItem(PASSES_STORAGE_KEY, JSON.stringify(passes));
    localStorage.setItem(MOCK_PASSES_SEEDED_KEY, 'true');
  }
}
