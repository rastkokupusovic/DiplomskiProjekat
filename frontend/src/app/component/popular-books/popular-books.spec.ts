import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopularBooks } from './popular-books';

describe('PopularBooks', () => {
  let component: PopularBooks;
  let fixture: ComponentFixture<PopularBooks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopularBooks]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PopularBooks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
