import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportsForReviewsBooks } from './reports-for-reviews-books';

describe('ReportsForReviewsBooks', () => {
  let component: ReportsForReviewsBooks;
  let fixture: ComponentFixture<ReportsForReviewsBooks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportsForReviewsBooks]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportsForReviewsBooks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
