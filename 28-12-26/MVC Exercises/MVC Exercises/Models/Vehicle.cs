namespace MVC_Exercises.Models
{
    public class Vehicle
    {
        public int Id { get; set; }
        public string Brand { get; set; }
        public string ModelName { get; set; }
        public int ManufacturingYear { get; set; }
        public int Price { get; set; }

        public Vehicle(int id, string brand, string model, int year, int price)
        {
            Id = id;
            Brand = brand;
            ModelName = model;
            ManufacturingYear = year;
            Price = price;
        }
    }
}
