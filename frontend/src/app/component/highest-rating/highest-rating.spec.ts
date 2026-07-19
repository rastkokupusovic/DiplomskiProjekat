import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HighestRating } from './highest-rating';

describe('HighestRating', () => {
  let component: HighestRating;
  let fixture: ComponentFixture<HighestRating>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HighestRating]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HighestRating);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
