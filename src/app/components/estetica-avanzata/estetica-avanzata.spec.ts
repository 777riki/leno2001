import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EsteticaAvanzata } from './estetica-avanzata';

describe('EsteticaAvanzata', () => {
  let component: EsteticaAvanzata;
  let fixture: ComponentFixture<EsteticaAvanzata>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EsteticaAvanzata]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EsteticaAvanzata);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
