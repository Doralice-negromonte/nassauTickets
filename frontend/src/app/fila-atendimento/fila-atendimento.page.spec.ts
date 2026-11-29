import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FilaAtendimentoPage } from './fila-atendimento.page';

describe('FilaAtendimentoPage', () => {
  let component: FilaAtendimentoPage;
  let fixture: ComponentFixture<FilaAtendimentoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FilaAtendimentoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
