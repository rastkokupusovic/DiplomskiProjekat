import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReviewsByUser } from './reviews-by-user';

describe('ReviewsByUser', () => {
  let component: ReviewsByUser;
  let fixture: ComponentFixture<ReviewsByUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReviewsByUser]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReviewsByUser);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
