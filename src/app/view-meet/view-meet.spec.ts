import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewMeet } from './view-meet';

describe('ViewMeet', () => {
  let component: ViewMeet;
  let fixture: ComponentFixture<ViewMeet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewMeet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewMeet);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
