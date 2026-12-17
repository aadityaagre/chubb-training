import { TestBed } from '@angular/core/testing';
import { PoliciesRepo } from './policies-repo';

describe('PoliciesRepo', () => {
  let service: PoliciesRepo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PoliciesRepo);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
