import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostOfFollowing } from './post-of-following';

describe('PostOfFollowing', () => {
  let component: PostOfFollowing;
  let fixture: ComponentFixture<PostOfFollowing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostOfFollowing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostOfFollowing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
