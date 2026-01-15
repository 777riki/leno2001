import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttivitaEstive } from './attivita-estive';

describe('AttivitaEstive', () => {
  let component: AttivitaEstive;
  let fixture: ComponentFixture<AttivitaEstive>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttivitaEstive]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttivitaEstive);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
