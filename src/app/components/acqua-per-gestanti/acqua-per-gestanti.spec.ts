import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcquaPerGestanti } from './acqua-per-gestanti';

describe('AcquaPerGestanti', () => {
  let component: AcquaPerGestanti;
  let fixture: ComponentFixture<AcquaPerGestanti>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcquaPerGestanti]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AcquaPerGestanti);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
