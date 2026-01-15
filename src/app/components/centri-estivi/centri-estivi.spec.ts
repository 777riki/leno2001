import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CentriEstivi } from './centri-estivi';

describe('CentriEstivi', () => {
  let component: CentriEstivi;
  let fixture: ComponentFixture<CentriEstivi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CentriEstivi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CentriEstivi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
