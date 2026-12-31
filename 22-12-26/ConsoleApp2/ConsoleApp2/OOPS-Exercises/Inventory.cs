class Inventory
{
    private int availableQuantity;

    public int ItemId { get; set; }
    public string ItemName { get; set; }
    public int AvailableQuantity
    {
        get
        {
            return availableQuantity;
        }

        set
        {
            if(value > 0)
            {
                availableQuantity = value;
            }
        }
    }

    public void AddStock(int quantity)
    {
        AvailableQuantity += quantity;
    }
    
    public void RemoveStock(int quantity)
    {
        AvailableQuantity -= quantity;
    }

    public void DisplayStock()
    {
        Console.WriteLine($"ID: {ItemId}");
        Console.WriteLine($"Item name: {ItemName}");
        Console.WriteLine($"Available quantity: {AvailableQuantity}");
    }
}