import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Clientregistration } from './clientregistration';

describe('Clientregistration', () => {
  let component: Clientregistration;
  let fixture: ComponentFixture<Clientregistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Clientregistration]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Clientregistration);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
