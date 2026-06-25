import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VoSessionsPage } from './vo-sessions.page';

describe('VoSessionsPage', () => {
  let component: VoSessionsPage;
  let fixture: ComponentFixture<VoSessionsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(VoSessionsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
