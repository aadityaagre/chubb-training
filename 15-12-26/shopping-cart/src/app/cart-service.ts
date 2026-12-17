import { Service } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Service()
export class CartService {
    private cartCount = new BehaviorSubject<number>(0);

    count$ = this.cartCount.asObservable();

    addProduct() {
        this.cartCount.next(this.cartCount.value + 1);
    }

    removeProduct() {
        if(this.cartCount.value > 0)
            this.cartCount.next(this.cartCount.value - 1);
    }
}
