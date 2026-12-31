class Products
{
    public void Exercise()
    {
        Dictionary<string, int> products = new Dictionary<string, int>();
        products.Add("Laptop", 55000);
        products.Add("Mouse", 800);
        products.Add("Keyboard", 1500);
        products.Add("Monitor", 12000);
        products.Add("Headphones", 2500);

        products.Add("Webcam", 3000);

        products["Laptop"] = 52000;

        products.Remove("Mouse");

        Console.WriteLine(products["Monitor"]);

        Console.WriteLine(products.ContainsKey("Printer"));

        Console.WriteLine(products.TryAdd("Keyboard", 1000));

        if (products.TryGetValue("Printer", out int price))
        {
            Console.WriteLine(price);
        }

        foreach(var pair in products)
        {
            Console.WriteLine($"{pair.Key} - {pair.Value}");
        }

        Console.WriteLine(products.Count);
    }
}