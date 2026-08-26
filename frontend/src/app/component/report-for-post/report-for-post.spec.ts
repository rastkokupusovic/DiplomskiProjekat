import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportForPost } from './report-for-post';

describe('ReportForPost', () => {
  let component: ReportForPost;
  let fixture: ComponentFixture<ReportForPost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportForPost]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportForPost);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
