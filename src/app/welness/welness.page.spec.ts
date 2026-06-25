import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WelnessPage } from './welness.page';

describe('WelnessPage', () => {
  let component: WelnessPage;
  let fixture: ComponentFixture<WelnessPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(WelnessPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
