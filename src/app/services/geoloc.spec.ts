import { TestBed } from '@angular/core/testing';

import { Geoloc } from './geoloc';

describe('Geoloc', () => {
  let service: Geoloc;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Geoloc);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
