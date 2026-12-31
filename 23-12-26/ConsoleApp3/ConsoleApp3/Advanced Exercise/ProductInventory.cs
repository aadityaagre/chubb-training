using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp3.Advanced_Exercise
{
    internal class Product {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Category { get; set; }
        public int Price { get; set; }
        public int Quantity { get; set; }

        public Product(int id, string name, string category, int price, int quantity)
        {
            Id = id;
            Name = name;
            Category = category;
            Price = price;
            Quantity = quantity;
        }
    }

    internal class ProductInventory
    {
        private List<Product> products;

        public double AverageProductPrice
        {
            get
            {
                return products.Average(product => product.Price);
            }
        }

        public int TotalInventoryValue
        {
            get
            {
                return products.Sum(product => product.Price * product.Quantity);
            }
        }

        public ProductInventory()
        {
            products = new List<Product>()
            {
                new Product(101, "Laptop", "Electronics", 55000, 10),
                new Product(102, "Mouse", "Accessories", 800, 20),
                new Product(103, "Keyboard", "Accessories", 1500, 15),
                new Product(104, "Monitor", "Electronics", 12000, 5),
                new Product(105, "Webcam", "Accessories", 3000, 3),
                new Product(106, "Tablet", "Electronics", 25000, 8)
            };
        }

        public void DisplayPriceAboveAmount(int amount)
        {
            IEnumerable<Product> filteredProducts = products.Where(product => product.Price > amount);

            foreach(Product product in filteredProducts)
            {
                Console.WriteLine($"{product.Name}: {product.Price}");
            }
        }

        public void DisplayNames()
        {
            IEnumerable<string> names = products.Select(product => product.Name);

            foreach(string name in names)
            {
                Console.WriteLine(name);
            }
        }

        public void SortProducts()
        {
            products = products.OrderByDescending(product => product.Price).ToList();
        }

        public void DisplayMostExpensiveProducts(int limit)
        {
            if (limit > products.Count) limit = products.Count;
            IEnumerable<Product> filteredProducts = products.OrderByDescending(product => product.Price).Take(limit);

            foreach( Product product in filteredProducts)
            {
                Console.WriteLine($"{product.Name}: {product.Price}");
            }
        }

        public void DisplayProductsByCategory()
        {
            IEnumerable<IGrouping<string, Product>> groupedProducts = products.GroupBy(product => product.Category);

            foreach(IGrouping<string, Product> category in groupedProducts)
            {
                Console.WriteLine($"-- {category.Key} --");
                
                foreach(Product product in category)
                {
                    Console.WriteLine(product.Name);
                }
            }
        }

        public void DisplayLessStockProducts(int limit)
        {
            IEnumerable<Product> filteredProducts = products.Where(product => product.Quantity < limit);

            foreach(Product product in filteredProducts)
            {
                Console.WriteLine($"{product.Name}: {product.Quantity}");
            }
        }
    }
}
