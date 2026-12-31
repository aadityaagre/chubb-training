using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Text;

namespace ConsoleApp3.Advanced_Exercise
{
    internal class InsufficientStockException: Exception
    {
        public InsufficientStockException(): base() { }
    }

    internal class ExceptionProduct
    {
        public int Quantity { get; set; }

        public ExceptionProduct(int quantity)
        {
            Quantity = quantity;
        }

        public void Purchase(object _quantity)
        {
            try
            {
                if(_quantity is not int)
                {
                    throw new FormatException();
                }

                int quantity = (int) _quantity;

                if(quantity <= 0)
                {
                    throw new ArgumentException();
                }

                if(quantity > Quantity)
                {
                    throw new InsufficientStockException();
                }

                Quantity -= quantity;

                Console.WriteLine("Purchase Successful!");
            }
            catch (FormatException)
            {
                Console.WriteLine("Only integer quantities are allowed.");
            }
            catch (ArgumentException)
            {
                Console.WriteLine("Only positive quantities are allowed.");
            }
            catch (InsufficientStockException)
            {
                Console.WriteLine("Sufficient stock is not available.");
            }
            catch(Exception e)
            {
                Console.WriteLine(e.Message);
            }
            finally
            {
                Console.WriteLine("Order processing completed");
            }
        }
    }
    internal static class OrderProcessing
    {
        public static void Demonstrate()
        {
            ExceptionProduct product = new ExceptionProduct(20);

            product.Purchase(5);
            product.Purchase(-2);
            product.Purchase(50);
            product.Purchase(0);
            product.Purchase("abc");
        }
    }
}
