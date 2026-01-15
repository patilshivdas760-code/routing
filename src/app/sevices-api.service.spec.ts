import { TestBed } from '@angular/core/testing';

import { SevicesApiService } from './sevices-api.service';

describe('SevicesApiService', () => {
  let service: SevicesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SevicesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
