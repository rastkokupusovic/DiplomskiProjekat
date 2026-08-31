import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeletePostAdmin } from './delete-post-admin';

describe('DeletePostAdmin', () => {
  let component: DeletePostAdmin;
  let fixture: ComponentFixture<DeletePostAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeletePostAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeletePostAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
