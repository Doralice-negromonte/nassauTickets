import { ChangeDetectorRef, Component, OnDestroy, OnInit, inject } from '@angular/core';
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

@Component({
  selector: 'app-iniciar-atendimento',
  templateUrl: './iniciar-atendimento.page.html',
  styleUrls: ['./iniciar-atendimento.page.scss'],
  standalone: false,
})
export class IniciarAtendimentoPage implements OnDestroy, OnInit {

  tempoAtendimento = '00:00:00';
  private router = inject(Router);
  private timerId: ReturnType<typeof setInterval> | null = null;
  private inicioDoCronometro = 0;
  private changeDetectorRef = inject(ChangeDetectorRef);
  actualPass: Pass | null = null;

  ionViewWillEnter() {
    const actualPassJSON = localStorage.getItem("beingAssisted");

    console.log("alsdoa");
    if (actualPassJSON != null) {
      this.actualPass = JSON.parse(actualPassJSON);
      this.iniciarCronometro();
    } else {
      this.router.navigateByUrl('/atendimento')
    }
  }

  ionViewWillLeave() {
    this.pararCronometro();
  }

  ngOnDestroy() {
    this.pararCronometro();
  }

  ngOnInit(): void {
    console.log("algo")
  }

  private iniciarCronometro() {
    if (this.timerId !== null) return;

    this.inicioDoCronometro = Date.now();
    this.atualizarTempo();
    this.timerId = setInterval(() => {
      this.atualizarTempo();
      this.changeDetectorRef.detectChanges();
    }, 1000);
  }

  private atualizarTempo() {
    const segundos = Math.floor((Date.now() - this.inicioDoCronometro) / 1000);
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segundosRestantes = segundos % 60;
    this.tempoAtendimento = [horas, minutos, segundosRestantes]
      .map(valor => String(valor).padStart(2, '0'))
      .join(':');
  }

  private pararCronometro() {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  async endInteraction() {
    this.pararCronometro();
    const passToRemove = this.actualPass;

    if (passToRemove) {
      const passesJSON = localStorage.getItem('passes');

      if (passesJSON) {
        try {
          const passes: unknown = JSON.parse(passesJSON);
          if (Array.isArray(passes)) {
            const remainingPasses = (passes as Pass[]).filter(pass =>
              !(pass.ticketNumber === passToRemove.ticketNumber &&
                pass.creationDate === passToRemove.creationDate)
            );
            localStorage.setItem('passes', JSON.stringify(remainingPasses));
          }
        } catch {
          // Preserva a lista caso o conteúdo do localStorage não seja JSON válido.
        }
      }
    }

    localStorage.removeItem('beingAssisted');
    this.actualPass = null;
    await this.router.navigateByUrl('/inicio-atendente');
  }
}
