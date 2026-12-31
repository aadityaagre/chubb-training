import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Product } from './product';
import { Discount } from '../discount';

describe('Product', () => {
  it('calculate discount at 10%', () => {
    const mockDiscountService = {
      getDiscountPercentage: vi.fn().mockReturnValue(10)
    }

    TestBed.configureTestingModule({
      imports: [Product],

      providers: [{ 
          provide: Discount, 
          useValue: mockDiscountService
      }]
    });

    const fixture = TestBed.createComponent(Product);
    const component = fixture.componentInstance;
    component.calculateFinalPrice();

    expect(component.price()).toBe(1800);
  });

  it('calculate discount at 25%', () => {
    const mockDiscountService = {
      getDiscountPercentage: vi.fn().mockReturnValue(25)
    }

    TestBed.configureTestingModule({
      imports: [Product],

      providers: [{ 
          provide: Discount, 
          useValue: mockDiscountService
      }]
    });

    const fixture = TestBed.createComponent(Product);
    const component = fixture.componentInstance;
    component.calculateFinalPrice();

    expect(component.price()).toBe(1500);
  });

  it('calculate discount at 0%', () => {
    const mockDiscountService = {
      getDiscountPercentage: vi.fn().mockReturnValue(0)
    }

    TestBed.configureTestingModule({
      imports: [Product],

      providers: [{ 
          provide: Discount, 
          useValue: mockDiscountService
      }]
    });

    const fixture = TestBed.createComponent(Product);
    const component = fixture.componentInstance;
    component.calculateFinalPrice();

    expect(component.price()).toBe(2000);
  });

  it('calculate discount at 50%', () => {
    const mockDiscountService = {
      getDiscountPercentage: vi.fn().mockReturnValue(50)
    }

    TestBed.configureTestingModule({
      imports: [Product],

      providers: [{ 
          provide: Discount, 
          useValue: mockDiscountService
      }]
    });

    const fixture = TestBed.createComponent(Product);
    const component = fixture.componentInstance;
    component.calculateFinalPrice();

    expect(component.price()).toBe(1000);
  });

  it('calculate discount at 100%', () => {
    const mockDiscountService = {
      getDiscountPercentage: vi.fn().mockReturnValue(100)
    }

    TestBed.configureTestingModule({
      imports: [Product],

      providers: [{ 
          provide: Discount, 
          useValue: mockDiscountService
      }]
    });

    const fixture = TestBed.createComponent(Product);
    const component = fixture.componentInstance;
    component.calculateFinalPrice();

    expect(component.price()).toBe(0);
  });
});
