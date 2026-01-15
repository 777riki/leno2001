import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalaPesi } from './sala-pesi';

describe('SalaPesi', () => {
  let component: SalaPesi;
  let fixture: ComponentFixture<SalaPesi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SalaPesi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalaPesi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
