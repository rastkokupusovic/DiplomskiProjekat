import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeactivationAccount } from './deactivation-account';

describe('DeactivationAccount', () => {
  let component: DeactivationAccount;
  let fixture: ComponentFixture<DeactivationAccount>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeactivationAccount]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeactivationAccount);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
