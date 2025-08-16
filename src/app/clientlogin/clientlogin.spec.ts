import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Clientlogin } from './clientlogin';

describe('Clientlogin', () => {
  let component: Clientlogin;
  let fixture: ComponentFixture<Clientlogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Clientlogin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Clientlogin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
