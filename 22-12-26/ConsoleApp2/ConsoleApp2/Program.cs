using ConsoleApp2;
using System.Collections;
class Program
{
    public static void Main(string[] args)
    {
        //Employee emp1 = new Employee(
        //    101, "Rahul", "IT", 50000    
        //);

        //emp1.DisplayDetails();

        //Employee emp2 = new Employee(
        //    102, "Priya", "HR", 45000
        //);

        //Employee emp3 = new Employee();

        //Employee emp1 = new Employee();

        //emp1.Salary = 50000;

        //Console.WriteLine(emp1.Salary);

        //emp1.Salary = -20000;

        //Console.WriteLine(emp1.Salary);

        //emp2.DisplayDetails();

        //Library library = new Library();

        //Console.WriteLine(library.AvailableBooks);

        //library.AddBooks(10);

        //Console.WriteLine(library.AvailableBooks);

        //library.BorrowBooks(20);

        //Console.WriteLine(library.AvailableBooks);

        //library.BorrowBooks(100);

        //Console.WriteLine(library.AvailableBooks);

        //Developer dev = new Developer();

        //dev.Id = 101;
        //dev.Name = "Rahul";
        //dev.Salary = 60000;
        //dev.ProgrammingLanguage = "C#";

        //dev.DisplayDetails();
        //dev.WriteCode();

        //Console.WriteLine();

        //Manager mgr = new Manager();

        //mgr.Id = 102;
        //mgr.Name = "Priya";
        //mgr.Salary = 90000;
        //mgr.TeamSize = 10;

        //mgr.DisplayDetails();
        //mgr.ManageTeam();

        //Developer dev = new Developer("Rahul");

        //Console.WriteLine(dev.Name);

        //Calculator calc = new Calculator();

        //Console.WriteLine(calc.Add(10, 20));

        //Console.WriteLine(calc.Add(10, 20, 30));

        //Console.WriteLine(calc.Add(10.5, 20.5));

        //Console.WriteLine(calc.Subtract(20, 10));

        //Console.WriteLine(calc.Subtract(20.25, 12.23));

        //Console.WriteLine(calc.Multiply(20, 10));

        //Console.WriteLine(calc.Multiply(2, 3, 4));

        //Console.WriteLine(calc.Divide(21, 7));

        //Console.WriteLine(calc.Divide(24.5, 0.5));

        //Employee emp1 = new Developer();
        //Employee emp2 = new Manager();
        //Employee emp3 = new Tester();

        //emp1.Work();
        //emp2.Work();
        //emp3.Work();

        //Report report1 = new PdfReport();
        //report1.Title = "Employee Report";

        //report1.DisplayTitle();
        //report1.Generate();

        //Report report2 = new ExcelReport();
        //report2.Title = "Attendance Report";

        //report2.DisplayTitle();
        //report2.Generate();

        //Report report3 = new CsvReport();
        //report3.Title = "Inventory Report";

        //report3.DisplayTitle();
        //report3.Generate();

        //INotification notification;

        //notification = new EmailNotification();
        //notification.Send("Welcome to the application");

        //notification = new SmsNotification();
        //notification.Send("Welcome to the application");

        //notification = new WhatsAppNotification();
        //notification.Send("Welcome to the application");

        //Employee emp1 = new Employee
        //{
        //    Id = 101,
        //    Name = "Rahul"
        //};

        //Employee emp2 = new Employee
        //{
        //    Id = 101,
        //    Name = "Rahul"
        //};

        //Console.WriteLine(emp1 == emp2);

        //Employee emp1 = new Employee(101, "Rahul");
        //Employee emp2 = new Employee(102, "Rahul");

        //Console.WriteLine(emp1 == emp2);

        //Car.Car car = new Car.Car();

        //car.startCar();
        //car.stopCar();

        //ReportService service = new ReportService();

        //service.GenerateReport(new SOLID.PdfReport());
        //service.GenerateReport(new SOLID.ExcelReport());
        //service.GenerateReport(new SOLID.CsvReport());

        //ArrayList items = new ArrayList();

        //items.Add(100);
        //items.Add(200);
        //items.Add("Rahul");

        //int first = (int)items[0];
        //int second = (int)items[1];

        //string name = (string)items[2];

        //Console.WriteLine(first + second);
        //Console.WriteLine(name);

        //List<int> numbers = new List<int>()
        //{
        //    10, 20, 30, 40, 50
        //};

        //// Add
        //numbers.Add(60);

        //// Add multiple values
        //numbers.AddRange(new int[] { 70, 80 });

        //// Insert at index 2
        //numbers.Insert(2, 25);

        //// Access an element
        //Console.WriteLine(numbers[0]);

        //// Update an element
        //numbers[0] = 100;

        //// Remove by value
        //numbers.Remove(30);

        //// Remove by index
        //numbers.RemoveAt(1);

        //// Check if a value exists
        //Console.WriteLine(numbers.Contains(40));

        //// Find index
        //Console.WriteLine(numbers.IndexOf(40));

        //// Count
        //Console.WriteLine(numbers.Count);

        //// Capacity
        //Console.WriteLine(numbers.Capacity);

        //// Sort
        //numbers.Sort();

        //// Reverse
        //numbers.Reverse();

        //// Display all values
        //foreach (int number in numbers)
        //{
        //    Console.WriteLine(number);
        //}

        //for (int i = 2; i < numbers.Count; i++)
        //{

        //}

        //// Clear the list
        //numbers.Clear();

        Dictionary<int, string> employees = new Dictionary<int, string>();

        // 1. Add elements
        employees.Add(101, "Rahul");
        employees.Add(102, "Priya");
        employees.Add(103, "Arjun");
        employees.Add(104, "Sneha");

        // 2. Access by key
        Console.WriteLine(employees[102]);

        // 3. Update a value
        employees[102] = "Anjali";

        // 4. Remove an element
        employees.Remove(103);

        // 5. Check if a key exists
        Console.WriteLine(employees.ContainsKey(101));

        // 6. Check if a value exists
        Console.WriteLine(employees.ContainsValue("Rahul"));

        // 7. Add without throwing a duplicate key exception
        bool added = employees.TryAdd(101, "Kiran");
        Console.WriteLine("Added: " + added);

        // 8. Safely retrieve a value
        if (employees.TryGetValue(999, out string? name))
        {
            Console.WriteLine(name);
        }
        else
        {
            Console.WriteLine("Employee not found");
        }

        // 9. Display all keys
        foreach (int key in employees.Keys)
        {
            Console.WriteLine(key);
        }

        // 10. Display all values
        foreach (string value in employees.Values)
        {
            Console.WriteLine(value);
        }

        // 11. Display all key-value pairs
        foreach (var emp in employees)
        {
            Console.WriteLine($"{emp.Key} - {emp.Value}");
        }

        // 12. Count elements
        Console.WriteLine(employees.Count);

        // 13. Clear all elements
        employees.Clear();

        Console.WriteLine(employees.Count);
    }
}