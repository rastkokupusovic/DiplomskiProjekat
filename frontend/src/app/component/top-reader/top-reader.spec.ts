import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopReader } from './top-reader';

describe('TopReader', () => {
  let component: TopReader;
  let fixture: ComponentFixture<TopReader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopReader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopReader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
