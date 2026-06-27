import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListOfFollowers } from './list-of-followers';

describe('ListOfFollowers', () => {
  let component: ListOfFollowers;
  let fixture: ComponentFixture<ListOfFollowers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListOfFollowers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListOfFollowers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
