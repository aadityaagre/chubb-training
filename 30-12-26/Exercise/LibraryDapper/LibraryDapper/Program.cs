using Dapper;
using Microsoft.Data.SqlClient;
using LibraryDapper;

string connectionString = "Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True";

using SqlConnection connection = new SqlConnection(connectionString);
await connection.OpenAsync();

string query = "SELECT * FROM Books";
IEnumerable<Book> books = connection.Query<Book>(query);
Console.WriteLine("Id: Title: Category: AvailableCopies");
foreach (Book book in books)
{
    Console.WriteLine($"{book.Id}: {book.Title}: {book.Category}: {book.AvailableCopies}");
}
Console.WriteLine();

query = "SELECT * FROM Books WHERE Id = @Id";
Console.Write("Enter book Id: ");
int id = Convert.ToInt32(Console.ReadLine());
var parameters = new { Id = id };
IEnumerable<Book> bookById = connection.Query<Book>(query, parameters);
if(bookById.Count() == 0)
{
    Console.WriteLine("No book found!");
}
else
{
    Console.WriteLine(bookById.FirstOrDefault()!.Title);
}
Console.WriteLine();

query = @"
    INSERT INTO Books (Title, Category, AvailableCopies) VALUES (@Title, @Category, @AvailableCopies);
    UPDATE Books SET AvailableCopies = @UpdatedAvailableCopies WHERE Title = @Title
";
int rowsAffected = connection.Execute(query, new {Title = "Computer Networks", Category = "Technology", AvailableCopies = 4, UpdatedAvailableCopies = 9});
Console.WriteLine($"{rowsAffected} row(s) affected.");
Console.WriteLine();

query = "DELETE FROM Books WHERE Id = @Id";
rowsAffected = connection.Execute(query, new { Id = 10 });
Console.WriteLine($"{rowsAffected} row(s) affected.");
Console.WriteLine();

query = "SELECT * FROM Books";
books = await connection.QueryAsync<Book>(query);
Console.WriteLine("Id: Title: Category: AvailableCopies");
foreach (Book book in books)
{
    Console.WriteLine($"{book.Id}: {book.Title}: {book.Category}: {book.AvailableCopies}");
}
Console.WriteLine();

query = "INSERT INTO Books (Title, Category, AvailableCopies) VALUES (@Title, @Category, @AvailableCopies);";
rowsAffected = await connection.ExecuteAsync(query, new { Title = "Nature Guide", Category = "Science", AvailableCopies = 3 });
Console.WriteLine($"{rowsAffected} row(s) affected.");
Console.WriteLine();