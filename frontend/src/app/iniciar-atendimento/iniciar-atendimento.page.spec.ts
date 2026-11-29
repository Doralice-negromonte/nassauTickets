import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IniciarAtendimentoPage } from './iniciar-atendimento.page';

describe('IniciarAtendimentoPage', () => {
  let component: IniciarAtendimentoPage;
  let fixture: ComponentFixture<IniciarAtendimentoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(IniciarAtendimentoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
