using System.Collections.Generic;

class Students
{
    public void Exercise()
    {
        List<string> students = new List<string>()
        {
            "Rahul", "Priya", "Arjun", "Sneha", "Kiran"
        };

        students.Add("Aaditya");
        students.Add("Ananmay");

        students.Insert(2, "Sumiti");

        students.Remove("Arjun");

        students[students.IndexOf("Priya")] = "Anjali";

        Console.WriteLine(students.Contains("Sneha"));

        students.Sort();


        foreach (string student in students)
        {
            Console.WriteLine(student);
        }
        Console.WriteLine(students.Count);
    }
}