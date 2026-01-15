import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Acquafitness } from './acquafitness';

describe('Acquafitness', () => {
  let component: Acquafitness;
  let fixture: ComponentFixture<Acquafitness>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Acquafitness]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Acquafitness);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
