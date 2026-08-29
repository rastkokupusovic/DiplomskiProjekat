import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllReportsReviews } from './all-reports-reviews';

describe('AllReportsReviews', () => {
  let component: AllReportsReviews;
  let fixture: ComponentFixture<AllReportsReviews>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllReportsReviews]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllReportsReviews);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
