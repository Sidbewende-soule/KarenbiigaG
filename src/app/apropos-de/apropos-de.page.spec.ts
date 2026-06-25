import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AProposDEPage } from './apropos-de.page';

describe('AProposDEPage', () => {
  let component: AProposDEPage;
  let fixture: ComponentFixture<AProposDEPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AProposDEPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
