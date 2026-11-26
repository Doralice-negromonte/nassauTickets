import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PainelChamadasPage } from './painel-chamadas.page';

describe('PainelChamadasPage', () => {
  let component: PainelChamadasPage;
  let fixture: ComponentFixture<PainelChamadasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PainelChamadasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
