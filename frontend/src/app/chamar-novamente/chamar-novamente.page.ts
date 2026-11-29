import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';

interface Pass {
  acronym: string;
  passNumber: number;
  ticketNumber: string;
  creationDate: string;
  type: string;
  guiche?: string;
}

@Component({
  selector: 'app-chamar-novamente',
  templateUrl: './chamar-novamente.page.html',
  styleUrls: ['./chamar-novamente.page.scss'],
  standalone: false,
})
export class ChamarNovamentePage implements OnInit {
  senhaAtual: Pass | null = null;

  private router = inject(Router);
  private changeDetectorRef = inject(ChangeDetectorRef);

  ngOnInit() {
    this.carregarSenhaAtual();
  }

  ionViewWillEnter() {
    this.carregarSenhaAtual();
    this.changeDetectorRef.detectChanges();
  }

  private carregarSenhaAtual() {
    const savedPass = localStorage.getItem('beingAssisted');
    if (!savedPass) {
      this.senhaAtual = null;
      this.router.navigateByUrl('/atendimento');
      return;
    }

    try {
      this.senhaAtual = JSON.parse(savedPass) as Pass;
    } catch {
      this.senhaAtual = null;
      this.router.navigateByUrl('/atendimento');
    }
  }

  get numeroSenha(): string {
    if (!this.senhaAtual) return '';
    return this.senhaAtual.ticketNumber ||
      `${this.senhaAtual.acronym} ${String(this.senhaAtual.passNumber).padStart(3, '0')}`;
  }

  get guiche(): string {
    return this.senhaAtual?.guiche || 'Guichê a definir';
  }

  chamarNovamente() {
    if (!this.senhaAtual) return;

    localStorage.setItem('beingAssisted', JSON.stringify(this.senhaAtual));
  }
}
