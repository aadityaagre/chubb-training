namespace ConsoleApp1
{
    internal class Program
    {
        static void Main(string[] args)
        {
            //Console.WriteLine("Hello, World!");

            //Employee emp = new Employee();

            //emp.ID = 87678;
            //emp.Name = "Rohit";
            //emp.Department = "IT";
            //emp.Salary = 68000;

            //emp.DisplayDetails();

            //Calculator calc = new Calculator();

            //Console.WriteLine(calc.Add(21, 7));
            //Console.WriteLine(calc.Subtract(21, 7));
            //Console.WriteLine(calc.Multiply(21, 7));
            //Console.WriteLine(calc.Divide(21, 7));

            //Student student = new Student();

            //student.StudentId = 101;
            //student.Name = "Rahul";
            //student.Marks1 = 56;
            //student.Marks2 = 99;
            //student.Marks3 = 0;

            //Console.WriteLine(student.CalculateTotal());
            //Console.WriteLine(student.CalculateAverage());
            //student.DisplayDetails();

            //Rectangle rect = new Rectangle();

            //rect.Length = 23;
            //rect.Width = 8;

            //Console.WriteLine(rect.CalculateArea());
            //Console.WriteLine(rect.CalculatePerimeter());

            //Vehicle vehicle = new Vehicle();

            //vehicle.RegistrationNumber = "AB12CD4567";
            //vehicle.Brand = "Maruti Suzuki";
            //vehicle.Model = "Brezza";
            //vehicle.Speed = 120;

            //vehicle.DisplayDetails();

            //vehicle.Accelerate(20);

            //vehicle.DisplayDetails();

            //vehicle.Brake(50);

            //vehicle.DisplayDetails();

            //Book book = new Book();

            //book.BookId = 1;
            //book.Title = "Harry Potter";
            //book.Author = "J. K. Rowling";
            //book.IsAvailable = true;

            //book.DisplayDetails();

            //Console.WriteLine(book.BorrowBook());

            //book.DisplayDetails();

            //Console.WriteLine(book.BorrowBook());

            //book.DisplayDetails();

            //book.ReturnBook();

            //book.DisplayDetails();

            HotelRoom room = new HotelRoom();

            room.RoomNumber = 1;
            room.RoomType = "Standard";
            room.PricePerNight = 10000;
            room.IsOccupied = false;

            room.DisplayDetails();

            Console.WriteLine(room.CheckIn());

            room.DisplayDetails();

            Console.WriteLine(room.CheckIn());

            room.DisplayDetails();

            room.CheckOut();

            room.DisplayDetails();
        }
    }
}
