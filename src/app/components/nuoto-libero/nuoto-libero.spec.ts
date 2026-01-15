import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NuotoLibero } from './nuoto-libero';

describe('NuotoLibero', () => {
  let component: NuotoLibero;
  let fixture: ComponentFixture<NuotoLibero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuotoLibero]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NuotoLibero);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
