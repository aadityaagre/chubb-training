using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class HotelRoom
    {
        public int RoomNumber { get; set; }
        public string RoomType { get; set; }
        public int PricePerNight { get; set; }
        public bool IsOccupied { get; set; }

        public bool CheckIn()
        {
            if (IsOccupied)
            {
                return false;
            } else
            {
                IsOccupied = true;
                return true;
            }
        }

        public void CheckOut()
        {
            IsOccupied = false;
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"Room Number: {RoomNumber}");
            Console.WriteLine($"Room Type: {RoomType}");
            Console.WriteLine($"Price per night: {PricePerNight}");
            Console.WriteLine($"Is Occupied: {IsOccupied}");
        }
    }
}
