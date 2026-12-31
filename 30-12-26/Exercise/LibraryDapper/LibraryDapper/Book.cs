using System;
using System.Collections.Generic;
using System.Text;

namespace LibraryDapper
{
    internal class Book
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public string Category { get; set; }
        public int AvailableCopies { get; set; }
    }
}
