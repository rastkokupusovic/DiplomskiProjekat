import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteReviewAdmin } from './delete-review-admin';

describe('DeleteReviewAdmin', () => {
  let component: DeleteReviewAdmin;
  let fixture: ComponentFixture<DeleteReviewAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteReviewAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteReviewAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
