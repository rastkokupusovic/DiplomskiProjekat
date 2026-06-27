import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListOfFollowing } from './list-of-following';

describe('ListOfFollowing', () => {
  let component: ListOfFollowing;
  let fixture: ComponentFixture<ListOfFollowing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListOfFollowing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListOfFollowing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
