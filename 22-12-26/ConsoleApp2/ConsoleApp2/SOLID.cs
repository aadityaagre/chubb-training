namespace SOLID
{
    // not following SRP

    class Employee
    {
        public void CalculateSalary()
        {
            Console.WriteLine("Calculating salary");
        }

        public void SaveToDatabase()
        {
            Console.WriteLine("Saving employee to database");
        }

        public void SendEmail()
        {
            Console.WriteLine("Sending email");
        }
    }

    // follows SRP

    class SalaryService
    {
        public void CalculateSalary()
        {
            Console.WriteLine("Calculating salary");
        }
    }

    class EmployeeRepository
    {
        public void Save()
        {
            Console.WriteLine("Saving employee to database");
        }
    }

    class EmailService
    {
        public void SendEmail()
        {
            Console.WriteLine("Sending email");
        }
    }

    // not following open/close principle

    class ReportService
    {
        public void Generate(string reportType)
        {
            if (reportType == "PDF")
            {
                Console.WriteLine("Generating PDF report");
            }
            else if (reportType == "Excel")
            {
                Console.WriteLine("Generating Excel report");
            }
            else if (reportType == "CSV")
            {
                Console.WriteLine("Generating CSV report");
            }
        }
    }

    // follows open/close principle
    interface IReport
    {
        void Generate();
    }

    class PdfReport : IReport
    {
        public void Generate()
        {
            Console.WriteLine("Generating PDF report");
        }
    }

    class ExcelReport : IReport
    {
        public void Generate()
        {
            Console.WriteLine("Generating Excel report");
        }
    }

    class CsvReport : IReport
    {
        public void Generate()
        {
            Console.WriteLine("Generating CSV report");
        }
    }
}

class ReportService
{
    public void GenerateReport(SOLID.IReport report)
    {
        report.Generate();
    }
}