using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp3.Advanced_Exercise
{
    internal class TemperatureSensor
    {
        public int Temperature { get; set; }

        public event EventHandler<int>? TemperatureExceeded;

        public void UpdateTemperature(int temperature)
        {
            Temperature = temperature;

            if(temperature > 40)
            {
                TemperatureExceeded?.Invoke(this, Temperature);
            }
        }

        public void SendAlert(object? sender, int temperature)
        {
            Console.WriteLine("ALERT! Temperature Exceeded");
        }

        public void LogTemperature(object? sender, int temperature)
        {
            Console.WriteLine($"Current Temperature: {temperature}");
        }

        public void Demonstration()
        {
            TemperatureExceeded += SendAlert;
            TemperatureExceeded += LogTemperature;

            UpdateTemperature(30);
            UpdateTemperature(38);
            UpdateTemperature(42);
            UpdateTemperature(45);

            TemperatureExceeded -= SendAlert;

            UpdateTemperature(50);
        }
    }
}
