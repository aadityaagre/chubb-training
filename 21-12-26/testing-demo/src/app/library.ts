import { Service, signal } from '@angular/core';

@Service()
export class Library {
    private availableBooks = signal<number>(50);

    getAvailableBooks() {
        return this.availableBooks();
    }

    addBooks(quantity: number) {
        this.availableBooks.update(value => value + quantity);
    }

    borrowBooks(quantity: number): boolean {
        if (this.availableBooks() >= quantity && quantity > 0) {
            this.availableBooks.update(value => value - quantity);
            return true;
        }
        return false;
    }

    returnBooks(quantity: number) {
        this.availableBooks.update(value => value + quantity);
    }

    isAvailable(quantity: number): boolean {
        return this.availableBooks() >= quantity;
    }
}
