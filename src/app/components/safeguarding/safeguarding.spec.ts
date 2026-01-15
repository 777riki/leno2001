import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Safeguarding } from './safeguarding';

describe('Safeguarding', () => {
  let component: Safeguarding;
  let fixture: ComponentFixture<Safeguarding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Safeguarding]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Safeguarding);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
