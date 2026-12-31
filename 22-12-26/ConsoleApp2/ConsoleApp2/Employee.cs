//class Employee
//{
//    //private int Id;
//    //private string Name;
//    //private string Department;
//    //private decimal Salary;

//    //public Employee()
//    //{

//    //}

//    //public Employee(int id, string name, string department, decimal salary)
//    //{
//    //    Id = id;
//    //    Name = name;
//    //    Department = department;
//    //    Salary = salary;

//    //    Console.WriteLine("Constructor executed");
//    //}

//    //public void DisplayDetails()
//    //{
//    //    Console.WriteLine($"ID: {Id}");
//    //    Console.WriteLine($"Name: {Name}");
//    //    Console.WriteLine($"Department: {Department}");
//    //    Console.WriteLine($"Salary: {Salary}");
//    //}

//    //private decimal salary;

//    //public decimal Salary
//    //{
//    //    get
//    //    {
//    //        return salary;
//    //    }

//    //    set
//    //    {
//    //        if(value >= 0)
//    //        {
//    //            salary = value;
//    //        } 
//    //        else
//    //        {
//    //            Console.WriteLine("Invalid Salary");
//    //        }
//    //    }
//    //}

//    //public int Id { get; set; }

//    //public string Name { get; set; } = "";

//    //public decimal Salary { get; set; }

//    //public void DisplayDetails()
//    //{
//    //    Console.WriteLine($"ID: {Id}");
//    //    Console.WriteLine($"Name: {Name}");
//    //    Console.WriteLine($"Salary: {Salary}");
//    //}

//    //public string Name { get; set; }

//    //public Employee(string name)
//    //{
//    //    Name = name;

//    //    Console.WriteLine("Employee constructor" + Name);
//    //}

//    //public virtual void Work()
//    //{
//    //    Console.WriteLine("Employee is working");
//    //}

//    //public int Id { get; set; }

//    //public string Name { get; set; } = "";

//}

record Employee(int Id, string Name);