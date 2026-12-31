using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Vehicle
    {
        public string RegistrationNumber { get; set; }
        public string Brand { get; set; }
        public string Model { get; set; }
        public int Speed { get; set; }

        public void Accelerate(int value)
        {
            Speed += value;
        }

        public void Brake(int value)
        {
            Speed -= value;
            if (Speed < 0) Speed = 0;
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"Registration Number: {RegistrationNumber}");
            Console.WriteLine($"Brand: {Brand}");
            Console.WriteLine($"Model: {Model}");
            Console.WriteLine($"Speed: {Speed}");
        }
    }
}
