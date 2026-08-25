import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BooksForAdmin } from './books-for-admin';

describe('BooksForAdmin', () => {
  let component: BooksForAdmin;
  let fixture: ComponentFixture<BooksForAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BooksForAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BooksForAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
