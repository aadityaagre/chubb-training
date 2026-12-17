import { Service } from '@angular/core';

@Service()
export class CartService {
    items: Map<number, number> = new Map<number, number>();

    addToCart(productId: number): number {
        if(this.items.has(productId)) {
            const currentQuantity: number = this.items.get(productId)!;
            this.items.set(productId, currentQuantity + 1);
            return currentQuantity + 1;
        } else {
            this.items.set(productId, 1);
            return 1;
        }
    }

    removeFromCart(productId: number): number {
        if(this.items.has(productId)) {
            const currentQuantity: number = this.items.get(productId)!;
            if(currentQuantity > 1) {
                this.items.set(productId, currentQuantity - 1);
                return currentQuantity - 1;
            } else {
                this.items.delete(productId);
                return 0;
            }
        } else {
            return 0;
        }
    }

    getQuantity(productId: number): number {
        if(this.items.has(productId)) {
            return this.items.get(productId)!;
        } else {
            return 0;
        }
    }

    getTotalItems(): number {
        let total = 0;
        for (const quantity of this.items.values()) {
            total += quantity;
        }
        return total;
    }

    getCartItems(): Map<number, number> {
        return this.items;
    }

    clearCart(): void {
        this.items.clear();
    }
}
