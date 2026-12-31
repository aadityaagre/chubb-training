using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp3.Collections_Exercise
{
    internal class Employee
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Designation { get; set; }

        public Employee(int id, string name, string designation)
        {
            Id = id;
            Name = name;
            Designation = designation;
        }
    }

    internal class DepartmentManagement
    {
        private readonly Dictionary<string, List<Employee>> departments;
        private int currentId;

        public string HighestEmployeeCountDepartment
        {
            get
            {
                string result = string.Empty;
                int count = -1;

                foreach(var department in  departments)
                {
                    if(department.Value.Count > count)
                    {
                        count = department.Value.Count;
                        result = department.Key;
                    }
                }

                return result;
            }
        }

        public int TotalEmployees
        {
            get
            {
                int count = 0;

                foreach(List<Employee> employees in departments.Values)
                {
                    count += employees.Count;
                }

                return count;
            }
        }

        public DepartmentManagement()
        {
            departments = new Dictionary<string, List<Employee>>();

            departments.Add("IT", new List<Employee>()
            {
                new Employee(101, "Rahul", "C# FSD"),
                new Employee(102, "Priya", "Java FSD"),
                new Employee(103, "Arjun", "Data Engineer")
            });

            departments.Add("HR", new List<Employee>()
            {
                new Employee(104, "Sneha", "Junior Manager"),
                new Employee(105, "Kiran", "Senior Manager"),
            });

            departments.Add("Operations", new List<Employee>()
            {
                new Employee(106, "Amit", "Junior Employee"),
                new Employee(107, "Neha", "Senior Employee"),
            });

            currentId = 108;
        }

        public bool AddNewDepartment(string department)
        {
            bool hasDepartment = departments.ContainsKey(department);
            if (hasDepartment) return false;

            departments.Add(department, new List<Employee>());
            return true;
        }

        public int AddNewEmployee(string name, string designation, string department)
        {
            bool hasDepartment = departments.ContainsKey(department);
            if(!hasDepartment) return -1;

            currentId++;
            departments[department].Add(new Employee(currentId, name, designation));
            return currentId;
        }

        public Employee? SearchEmployee(int id)
        {
            foreach(List<Employee> employees in departments.Values)
            {
                foreach (Employee employee in employees)
                {
                    if(employee.Id == id) return employee;
                }
            }

            return null;
        }

        public bool TransferEmployee(int id, string department)
        {
            bool hasDepartment = departments.ContainsKey(department);
            if (!hasDepartment) return false;

            foreach(List<Employee> employees in departments.Values)
            {
                foreach(Employee employee in employees)
                {
                    if(employee.Id == id)
                    {
                        departments[department].Add(employee);
                        employees.Remove(employee);
                        return true;
                    }
                }
            }

            return false;
        }

        public void DisplayEmployeeCounts()
        {
            foreach(var department in departments)
            {
                Console.WriteLine($"{department.Key}: {department.Value.Count}");
            }
        }
    }
}
