import { TestBed } from '@angular/core/testing';

import { Clientservice } from './clientservice';

describe('Clientservice', () => {
  let service: Clientservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Clientservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
