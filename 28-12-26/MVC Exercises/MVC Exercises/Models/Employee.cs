using System.ComponentModel.DataAnnotations;

namespace MVC_Exercises.Models
{
    public class Employee
    {
        [Range(1, 9999, ErrorMessage = "ID should be between 1 and 9999")]
        public int Id { get; set; }

        [Required(ErrorMessage = "Name is required")]
        [StringLength(50, MinimumLength = 3, ErrorMessage = "Name should be between 3 and 50 characters")]
        public string Name { get; set; }

        [Required(ErrorMessage = "Email is required")]
        [EmailAddress(ErrorMessage = "Enter a valid E-mail address")]
        public string Email { get; set; }

        [Required(ErrorMessage = "Department is required")]
        public string Department { get; set; }

        [Range(0, 40, ErrorMessage = "Experience should be between 0 and 40")]
        public int Experience { get; set; }

        [Range(15000, 500000, ErrorMessage = "Salary should be between 15000 and 500000")]
        public int Salary { get; set; }
    }
}
