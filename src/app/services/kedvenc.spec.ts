import { TestBed } from '@angular/core/testing';
import { Kedvenc } from './kedvenc';

describe('Kedvenc', () => {
  let service: Kedvenc;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Kedvenc);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
