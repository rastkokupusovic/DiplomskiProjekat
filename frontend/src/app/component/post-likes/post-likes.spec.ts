import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostLikes } from './post-likes';

describe('PostLikes', () => {
  let component: PostLikes;
  let fixture: ComponentFixture<PostLikes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostLikes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostLikes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
