import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChamarNovamentePage } from './chamar-novamente.page';

describe('ChamarNovamentePage', () => {
  let component: ChamarNovamentePage;
  let fixture: ComponentFixture<ChamarNovamentePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ChamarNovamentePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
