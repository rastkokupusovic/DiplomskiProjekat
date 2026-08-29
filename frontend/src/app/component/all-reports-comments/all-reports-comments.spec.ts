import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllReportsComments } from './all-reports-comments';

describe('AllReportsComments', () => {
  let component: AllReportsComments;
  let fixture: ComponentFixture<AllReportsComments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllReportsComments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllReportsComments);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
