import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteCommentAdmin } from './delete-comment-admin';

describe('DeleteCommentAdmin', () => {
  let component: DeleteCommentAdmin;
  let fixture: ComponentFixture<DeleteCommentAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteCommentAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteCommentAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
