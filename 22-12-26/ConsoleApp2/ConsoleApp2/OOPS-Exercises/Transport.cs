class Vehicle
{
    public int VehicleNumber { get; set; }
    public string Brand { get; set; }
    public string Model { get; set; }

    public Vehicle(int vehicleNumber, string brand, string model)
    {
        VehicleNumber = vehicleNumber;
        Brand = brand;
        Model = model;
    }

    public virtual void Start()
    {
        Console.WriteLine("Vehicle engine started");
    }
}

class Car: Vehicle
{
    public int NumberOfDoors { get; set; }

    public Car(int numberOfDoors, int vehicleNumber, string brand, string model): base(vehicleNumber, brand, model)
    {
        NumberOfDoors = numberOfDoors;
    }

    public override void Start()
    {
        Console.WriteLine("Car engine started");
    }
}

class Bike: Vehicle
{
    public int EngineCapacity { get; set; }

    public Bike(int engineCapacity, int vehicleNumber, string brand, string model): base(vehicleNumber, brand, model)
    {
        EngineCapacity= engineCapacity;
    }

    public override void Start()
    {
        Console.WriteLine("Bike engine started");
    }
}

class Bus: Vehicle
{
    public int SeatingCapacity { get; set; }

    public Bus(int seatingCapacity, int vehicleNumber, string brand, string model): base(vehicleNumber, brand, model)
    {
        SeatingCapacity = seatingCapacity;
    }

    public override void Start()
    {
        Console.WriteLine("Bus engine started");
    }
}