using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp3.Advanced_Exercise
{
    internal static class StringExtensions
    {
        public static int WordCount(this string s)
        {
            return s.Split(" ", StringSplitOptions.RemoveEmptyEntries).Length;
        }

        public static string ReverseText(this string s)
        {
            char[] charArray = s.ToCharArray();
            Array.Reverse(charArray);
            return new string(charArray);
        }

        public static bool IsPalindrome(this string s)
        {
            if(s == s.ReverseText())
            {
                return true;
            }
            else
            {
                return false;
            }
        }

        public static string RemoveSpaces(this string s)
        {
            return s.Replace(" ", "");
        }
    }

    internal static class ExtensionMethods
    {
        public static void Demonstrate()
        {
            string text = "Welcome to C Sharp";

            Console.WriteLine(text.WordCount());
            Console.WriteLine(text.ReverseText());
            Console.WriteLine(text.IsPalindrome());
            Console.WriteLine(text.RemoveSpaces());

            string word = "madam";

            Console.WriteLine(word.WordCount());
            Console.WriteLine(word.ReverseText());
            Console.WriteLine(word.IsPalindrome());
            Console.WriteLine(word.RemoveSpaces());
        }
    }
}
