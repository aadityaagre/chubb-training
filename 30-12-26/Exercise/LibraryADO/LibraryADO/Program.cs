using Microsoft.Data.SqlClient;

string connectionString = "Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True";

using SqlConnection connection = new SqlConnection(connectionString);

try
{
    connection.Open();

    string query = "SELECT Title FROM Books";
    using SqlCommand command1 = new SqlCommand(query, connection);
    using (SqlDataReader reader1 = command1.ExecuteReader())
    {
        Console.WriteLine("---- All Books ----");
        while (reader1.Read())
        {
            Console.WriteLine(reader1["Title"]);
        }
        Console.WriteLine();
    }

    Console.Write("Enter category: ");
    string category = Console.ReadLine()!;
    query = "SELECT Title FROM Books WHERE Category = @Category";
    using SqlCommand command2 = new SqlCommand(query, connection);
    command2.Parameters.Add("@Category", System.Data.SqlDbType.NVarChar, 50).Value = category;
    using (SqlDataReader reader2 = command2.ExecuteReader())
    {
        Console.WriteLine($"---- {category} Books ----");
        while (reader2.Read())
        {
            Console.WriteLine(reader2["Title"]);
        }
        Console.WriteLine();
    }

    query = "INSERT INTO Books (Title, Category, AvailableCopies) VALUES (@Title, @Category, @AvailableCopies)";
    using SqlCommand command3 = new SqlCommand(query, connection);
    command3.Parameters.Add("@Title", System.Data.SqlDbType.NVarChar, 100).Value = "Data Structures";
    command3.Parameters.Add("@Category", System.Data.SqlDbType.NVarChar, 50).Value = "Technology";
    command3.Parameters.Add("@AvailableCopies", System.Data.SqlDbType.Int).Value = 5;
    int rowsAffected = command3.ExecuteNonQuery();
    Console.WriteLine($"{rowsAffected} row(s) affected.");
    Console.WriteLine();

    query = @"
                UPDATE Books SET AvailableCopies = 7 WHERE Title = 'Data Structures';
                DELETE FROM Books WHERE Id = 7;
            ";
    using SqlCommand command4 = new SqlCommand(query, connection);
    rowsAffected = command4.ExecuteNonQuery();
    Console.WriteLine($"{rowsAffected} row(s) affected.");
    Console.WriteLine();

    query = "SELECT COUNT(*) FROM Books";
    using SqlCommand command5 = new SqlCommand(query, connection);
    int totalRows = Convert.ToInt32(command5.ExecuteScalar());
    Console.WriteLine($"{totalRows} rows.");
    Console.WriteLine();

    using SqlTransaction transaction1 = connection.BeginTransaction();
    try
    {
        query = "UPDATE Books SET AvailableCopies = AvailableCopies - 1 WHERE Id = 1";
        using SqlCommand command6 = new SqlCommand(query, connection, transaction1);
        command6.ExecuteNonQuery();

        query = "INSERT INTO BookLoans (LoanCode, BookId, Borrower) VALUES ('L003', 1, 'Anil')";
        using SqlCommand command7 = new SqlCommand(query, connection, transaction1);
        command7.ExecuteNonQuery();

        transaction1.Commit();
        Console.WriteLine("Transaction Completed Successfully!");
    }
    catch (Exception ex)
    {
        transaction1.Rollback();
        Console.WriteLine("Transaction Failed!");
    }
    finally
    {
        Console.WriteLine();
    }

    using SqlTransaction transaction2 = connection.BeginTransaction();
    try
    {
        query = "UPDATE Books SET AvailableCopies = AvailableCopies - 1 WHERE Id = 1";
        using SqlCommand command6 = new SqlCommand(query, connection, transaction2);
        command6.ExecuteNonQuery();

        query = "INSERT INTO BookLoans (LoanCode, BookId, Borrower) VALUES ('L003', 1, 'Anil')";
        using SqlCommand command7 = new SqlCommand(query, connection, transaction2);
        command7.ExecuteNonQuery();

        transaction2.Commit();
        Console.WriteLine("Transaction Completed Successfully!");
    }
    catch (Exception ex)
    {
        transaction2.Rollback();
        Console.WriteLine("Transaction Failed!");
    }
}
catch (SqlException ex)
{
    Console.WriteLine(ex.Message);
}