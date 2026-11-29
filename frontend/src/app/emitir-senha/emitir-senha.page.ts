import { Component, inject } from '@angular/core';
import { ToastController } from '@ionic/angular';

interface TypePassword {
  acronym: string;
  desc: string;
  icon: string;
  colorClass: 'red' | 'blue' | 'green';
}

interface Pass {
  acronym: string;
  passNumber: number;
  ticketNumber: string;
  creationDate: string;
  type: string;
  status: string;
}

const PASSES_STORAGE_KEY = 'passes';
const LEGACY_PASS_STORAGE_KEY = 'userPass';

@Component({
  selector: 'app-emitir-senha',
  templateUrl: './emitir-senha.page.html',
  styleUrls: ['./emitir-senha.page.scss'],
  standalone: false,
})
export class EmitirSenhaPage {
  typesPassword: TypePassword[] = [
    { acronym: 'SP', desc: 'Prioritária', icon: 'person', colorClass: 'red' },
    { acronym: 'SE', desc: 'Retirada de Exames', icon: 'flask', colorClass: 'blue' },
    { acronym: 'SG', desc: 'Geral', icon: 'people', colorClass: 'green' },
  ];

  passGenerated: boolean = false;
  passes: Pass[] = this.loadPasses();
  generatedPass: Pass | null = null;

  private toastController = inject(ToastController);

  ionViewWillEnter() {
    this.passGenerated = false;
    this.generatedPass = null;
  }

  private loadPasses(): Pass[] {
    const passesJson = localStorage.getItem(PASSES_STORAGE_KEY);
    if (passesJson) {
      try {
        const parsed: unknown = JSON.parse(passesJson);
        return Array.isArray(parsed) ? parsed as Pass[] : [];
      } catch {
        return [];
      }
    }

    const legacyPassJson = localStorage.getItem(LEGACY_PASS_STORAGE_KEY);
    if (legacyPassJson) {
      try {
        const legacyPass = JSON.parse(legacyPassJson) as Partial<Pass>;
        if (legacyPass.acronym && legacyPass.creationDate) {
          const migratedPass: Pass = {
            acronym: legacyPass.acronym,
            passNumber: Number(legacyPass.passNumber) || 1,
            ticketNumber: legacyPass.ticketNumber || '',
            creationDate: new Date(legacyPass.creationDate).toISOString(),
            type: legacyPass.type || legacyPass.acronym,
            status: 'Aguardando',
          };
          localStorage.setItem(PASSES_STORAGE_KEY, JSON.stringify([migratedPass]));
          return [migratedPass];
        }
      } catch {
      }
    }
    return [];
  }

  private wasIssuedOnDate(pass: Pass, date: Date): boolean {
    const passDate = new Date(pass.creationDate);
    return !Number.isNaN(passDate.getTime()) &&
      passDate.getFullYear() === date.getFullYear() &&
      passDate.getMonth() === date.getMonth() &&
      passDate.getDate() === date.getDate();
  }

  async selectPass(passType: TypePassword) {
    this.passes = this.loadPasses();
    const creationDate = new Date();
    const existingPass = [...this.passes].reverse().find(pass =>
      this.wasIssuedOnDate(pass, creationDate)
    );

    if (existingPass) {
      const ticketNumber = existingPass.ticketNumber ||
        `${existingPass.acronym} ${String(existingPass.passNumber).padStart(3, '0')}`;
      const toast = await this.toastController.create({
        message: `Você já gerou a senha ${ticketNumber}.`,
        duration: 3500,
        position: 'top',
        cssClass: 'ticket-exists-toast',
        icon: 'checkmark-circle-outline',
      });
      await toast.present();
      return;
    }

    const lastPass = this.passes.reduce<Pass | null>((latest, pass) => {
      if (!latest) return pass;
      return new Date(pass.creationDate).getTime() >= new Date(latest.creationDate).getTime()
        ? pass
        : latest;
    }, null);
    const lastNumber = lastPass
      ? Number(lastPass.passNumber) || Number((lastPass.ticketNumber || '').match(/(\d+)$/)?.[1]) || 0
      : 0;
    const sequence = lastNumber + 1;

    const newPass: Pass = {
      acronym: passType.acronym,
      creationDate: creationDate.toISOString(),
      type: passType.desc,
      passNumber: sequence,
      ticketNumber: `${passType.acronym} ${String(sequence).padStart(3, '0')}`,
      status: 'Aguardando',
    };

    this.generatedPass = newPass;
    this.passes = [...this.passes, newPass];
    localStorage.setItem(PASSES_STORAGE_KEY, JSON.stringify(this.passes));

    this.passGenerated = true;
  }
}
