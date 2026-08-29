import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportReview } from './report-review';

describe('ReportReview', () => {
  let component: ReportReview;
  let fixture: ComponentFixture<ReportReview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportReview]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportReview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
