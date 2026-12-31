using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp3.Collections_Exercise
{
    internal class Product
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public int Price { get; set; }
        public int Quantity { get; set; }

        public Product(int id,  string name, int price, int quantity)
        {
            Id = id;
            Name = name;
            Price = price;
            Quantity = quantity;
        }
    }

    internal class InventoryManagement
    {
        private readonly List<Product> products;
        private int currentId;

        public int TotalValue
        {
            get
            {
                int total = 0;

                foreach(Product product in products)
                {
                    total += product.Price * product.Quantity;
                }

                return total;
            }
        }
        
        public InventoryManagement()
        {
            products = new List<Product>();

            products.Add(new Product(101, "Laptop", 55000, 10));
            products.Add(new Product(102, "Mouse", 800, 25));
            products.Add(new Product(103, "Keyboard", 1500, 15));
            products.Add(new Product(104, "Monitor", 12000, 3));
            products.Add(new Product(105, "Webcam", 3000, 2));

            currentId = 105;
        }

        public int AddProduct(string name, int price, int quantity)
        {
            currentId++;
            products.Add(new Product(currentId, name, price, quantity));
            return currentId;
        }

        public Product? SearchProduct(int id)
        {
            return products.Find(product => product.Id == id);
        }

        public bool UpdatePrice(int id,  int price)
        {
            Product? product = products.Find(product => product.Id == id);

            if (product != null)
            {
                product.Price = price;
                return true;
            }
            else
            {
                return false;
            }
        }

        public bool RemoveProduct(int id)
        {
            int removed = products.RemoveAll(product => product.Id == id);

            if(removed != 0)
            {
                return true;
            }
            else
            {
                return false;
            }
        }

        public void DisplayLowStockProducts()
        {
            foreach(Product product in products)
            {
                if(product.Quantity < 5)
                {
                    Console.WriteLine($"{product.Name}: {product.Quantity}");
                }
            }
        }

        public void DisplayMostExpensiveProduct()
        {
            if (products.Count == 0) return;

            Product? mostExpensiveProduct = null;

            foreach(Product product in products)
            {
                if(mostExpensiveProduct == null || product.Price > mostExpensiveProduct.Price)
                {
                    mostExpensiveProduct = product;
                }
            }

            Console.WriteLine($"{mostExpensiveProduct!.Name}: {mostExpensiveProduct!.Price}");
        }
    }
}
