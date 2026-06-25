import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VosNotesPage } from './vos-notes.page';

describe('VosNotesPage', () => {
  let component: VosNotesPage;
  let fixture: ComponentFixture<VosNotesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(VosNotesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
