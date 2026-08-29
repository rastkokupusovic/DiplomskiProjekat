import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllReportsPosts } from './all-reports-posts';

describe('AllReportsPosts', () => {
  let component: AllReportsPosts;
  let fixture: ComponentFixture<AllReportsPosts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllReportsPosts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllReportsPosts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
