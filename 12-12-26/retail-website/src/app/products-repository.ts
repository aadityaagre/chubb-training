import { Service } from '@angular/core';

export interface Product {
    id: number;
    brand: string;
    name: string;
    category: string;
    description: string;
    price: number;
    discountedPrice: number;
    estimatedDelivery: Date;
}

@Service()
export class ProductsRepository {
    products: Product[] = [
        {
            id: 1,
            brand: 'Samsung',
            name: 'Samsung Galaxy M17e 5G',
            category: 'Electronics',
            description: 'Blitz Blue | 4GB RAM | 128GB Storage | Monster 6000mAh Battery | 120 Hz Refresh Rate | IP54 Rating | 6 Gen OS Upgrades | 50MP Dual Camera | Knox Security | AI',
            price: 20499,
            discountedPrice: 20499,
            estimatedDelivery: new Date('2026-12-14')
        },
        {
            id: 2,
            brand: 'Apple',
            name: 'iPhone 15',
            category: 'Electronics',
            description: 'Midnight | 6GB RAM | 128GB Storage | A17 Bionic Chip | 48MP Camera | iOS 17',
            price: 79999,
            discountedPrice: 74999,
            estimatedDelivery: new Date('2026-12-16')
        },
        {
            id: 3,
            brand: 'OnePlus',
            name: 'OnePlus 12',
            category: 'Electronics',
            description: 'Black | 12GB RAM | 256GB Storage | Snapdragon 8 Gen 3 | 50MP Camera | OxygenOS',
            price: 69999,
            discountedPrice: 64999,
            estimatedDelivery: new Date('2026-12-18')
        }
    ];

    getAllProducts(): Product[] {
        return this.products;
    }

    searchProducts(query: string): Product[] {
        const terms: string[] = query.split(' ').map(term => term.toLowerCase());

        return this.products.filter(product => {
            const productString = `${product.brand} ${product.name} ${product.category} ${product.description}`.toLowerCase();
            return terms.some(term => productString.includes(term));
        });
    }

    getProduct(id: number): Product {
        return this.products.find(p => p.id === id)!;
    }
}
