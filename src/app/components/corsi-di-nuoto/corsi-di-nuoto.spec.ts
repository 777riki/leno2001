import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorsiDiNuoto } from './corsi-di-nuoto';

describe('CorsiDiNuoto', () => {
  let component: CorsiDiNuoto;
  let fixture: ComponentFixture<CorsiDiNuoto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CorsiDiNuoto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CorsiDiNuoto);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
