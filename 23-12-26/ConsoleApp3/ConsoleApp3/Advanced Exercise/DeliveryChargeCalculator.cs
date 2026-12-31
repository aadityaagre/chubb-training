using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp3.Advanced_Exercise
{
    internal class DeliveryChargeCalculator
    {
        public delegate int DeliveryCharge(int distance);

        public int StandardCharge(int distance)
        {
            return distance * 10;
        }

        public int ExpressCharge(int distance)
        {
            return distance * 20;
        }

        public int PremiumCharge(int distance)
        {
            return distance * 30;
        }

        public int CalculateDelivery(int distance, DeliveryCharge deliveryCharge)
        {
            return deliveryCharge(distance);
        }

        public void Demonstration()
        {
            int distance = 25;

            Console.WriteLine($"Standard Delivery: {CalculateDelivery(distance, StandardCharge)}");
            Console.WriteLine($"Express Delivery: {CalculateDelivery(distance, ExpressCharge)}");
            Console.WriteLine($"Premium Delivery: {CalculateDelivery(distance, PremiumCharge)}");
            Console.WriteLine($"Lambda Delivery: {CalculateDelivery(distance, distance => distance * 40)}");
        }
    }
}
