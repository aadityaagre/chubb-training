class Departments
{
    public void Exercise()
    {
        Dictionary<string, List<string>> departments = new Dictionary<string, List<string>>();
        departments.Add("IT", new List<string>()
        {
            "Rahul", "Priya", "Arjun"
        });
        departments.Add("HR", new List<string>()
        {
            "Sneha", "Kiran"
        });
        departments.Add("Finance", new List<string>()
        {
            "Amit", "Neha"
        });

        departments["IT"].Add("Aaditya");

        departments["HR"].Remove("Kiran");

        departments.Add("Marketing", new List<string>()
        {
            "Ananmay", "Sumiti"
        });

        foreach(string emp in departments["IT"])
        {
            Console.WriteLine(emp);
        }

        foreach(string dep in departments.Keys)
        {
            Console.WriteLine($"{dep} - {departments[dep].Count}");
        }

        foreach(string dep in departments.Keys)
        {
            Console.Write(dep + ": ");
            foreach(string emp in departments[dep])
            {
                Console.Write(emp + " ");
            }
            Console.WriteLine();
        }
    }
}