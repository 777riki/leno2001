import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AreaWellness } from './area-wellness';

describe('AreaWellness', () => {
  let component: AreaWellness;
  let fixture: ComponentFixture<AreaWellness>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AreaWellness]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AreaWellness);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
