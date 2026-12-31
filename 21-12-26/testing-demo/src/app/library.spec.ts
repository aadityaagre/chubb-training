import { TestBed } from '@angular/core/testing';
import { Library } from './library';

describe('Library', () => {
  let service: Library;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Library);
  });

  it('initial book count should be 50', () => {
    expect(service.getAvailableBooks()).toBe(50);
  });

  it('should add 10 books', () => {
    service.addBooks(10);
    expect(service.getAvailableBooks()).toBe(60);
  });

  it('should borrow 5 books', () => {
    const result = service.borrowBooks(5);
    expect(result).toBe(true);
    expect(service.getAvailableBooks()).toBe(45);
  });

  it('should not borrow more books than available', () => {
    const result = service.borrowBooks(60);
    expect(result).toBe(false);
    expect(service.getAvailableBooks()).toBe(50);
  });

  it('should return books', () => {
    service.borrowBooks(10);
    service.returnBooks(5);
    expect(service.getAvailableBooks()).toBe(45);
  });

  it('should check availability of books', () => {
    expect(service.isAvailable(20)).toBe(true);
    expect(service.isAvailable(100)).toBe(false);
  });

  it('should not allow borrowing negative number of books', () => {
    const result = service.borrowBooks(-5);
    expect(result).toBe(false);
    expect(service.getAvailableBooks()).toBe(50);
  });
});
