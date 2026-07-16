import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mutuals } from './mutuals';

describe('Mutuals', () => {
  let component: Mutuals;
  let fixture: ComponentFixture<Mutuals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mutuals]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mutuals);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
