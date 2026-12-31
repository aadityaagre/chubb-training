using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    internal class Manager : Employee
    {
        //public int TeamSize { get; set; }

        //public void ManageTeam()
        //{
        //    Console.WriteLine(
        //        $"{Name} manages {TeamSize} employees"
        //    );
        //}

        public override void Work()
        {
            Console.WriteLine("Manager is managing the team");
        }
    }
}
