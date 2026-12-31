using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    internal class Developer: Employee
    {
        //public string ProgrammingLanguage { get; set; } = "";

        //public void WriteCode()
        //{
        //    Console.WriteLine(
        //        $"{Name} is writing {ProgrammingLanguage} code"    
        //    );
        //}

        //public Developer(string name): base(name) 
        //{
        //    Console.WriteLine("Developer constructor");
        //}

        public override void Work()
        {
            Console.WriteLine("Developer is writing code");
        }
    }
}