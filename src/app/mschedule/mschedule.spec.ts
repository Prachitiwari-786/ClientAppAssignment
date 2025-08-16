import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mschedule } from './mschedule';

describe('Mschedule', () => {
  let component: Mschedule;
  let fixture: ComponentFixture<Mschedule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Mschedule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mschedule);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
