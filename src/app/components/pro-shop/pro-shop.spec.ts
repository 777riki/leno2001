import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProShop } from './pro-shop';

describe('ProShop', () => {
  let component: ProShop;
  let fixture: ComponentFixture<ProShop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProShop]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProShop);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
