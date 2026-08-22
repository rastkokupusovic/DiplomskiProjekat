import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListOfLikes } from './list-of-likes';

describe('ListOfLikes', () => {
  let component: ListOfLikes;
  let fixture: ComponentFixture<ListOfLikes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListOfLikes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListOfLikes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
