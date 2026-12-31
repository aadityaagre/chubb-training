class Patient
{
    private int age;

    public int PatientId { get; set; }
    public string Name { get; set; }
    public int Age
    {
        get
        {
            return age;
        }

        set
        {
            if(value >= 0 && value <= 120)
            {
                age = value;
            }
        }
    }
    public int NumberOfDays { get; set; }
    public int ChargePerDay { get; set; }

    public Patient()
    {
        PatientId = 0;
        Name = "John Doe";
        Age = 0;
        NumberOfDays = 0;
        ChargePerDay = 0;
    }

    public Patient(int id, string name, int age, int numberOfDays, int chargePerDay)
    {
        PatientId = id;
        Name = name;
        Age = age;
        NumberOfDays = numberOfDays;
        ChargePerDay = chargePerDay;
    }

    public int CalculateBill()
    {
        return NumberOfDays * ChargePerDay;
    }

    public void DisplayDetails()
    {
        Console.WriteLine($"ID: {PatientId}");
        Console.WriteLine($"Patient Name: {Name}");
        Console.WriteLine($"Patient Age: {Age}");
        Console.WriteLine($"Number of days: {NumberOfDays}");
        Console.WriteLine($"Charge per day: ${ChargePerDay}");
    }
}