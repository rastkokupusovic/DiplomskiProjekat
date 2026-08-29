import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportForComment } from './report-for-comment';

describe('ReportForComment', () => {
  let component: ReportForComment;
  let fixture: ComponentFixture<ReportForComment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportForComment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportForComment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
