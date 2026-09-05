import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuspendAccount } from './suspend-account';

describe('SuspendAccount', () => {
  let component: SuspendAccount;
  let fixture: ComponentFixture<SuspendAccount>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuspendAccount]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuspendAccount);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
