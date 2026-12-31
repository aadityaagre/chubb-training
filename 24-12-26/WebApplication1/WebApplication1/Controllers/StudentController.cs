using Microsoft.AspNetCore.Mvc;
using WebApplication1.Models;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller
    {
        //public string FirstName()
        //{
        //    return "Aaditya";
        //}

        //public string LastName()
        //{
        //    return "Agre";
        //}

        //public string Index()
        //{
        //    return "This is an index page";
        //}

        //public IActionResult FirstName()
        //{
        //    return View();
        //}

        //public IActionResult LastName()
        //{
        //    return View();
        //}

        //public IActionResult Details()
        //{
        //    return View();
        //}

        public IActionResult Index()
        {
            //ViewData["Name"] = "Rahul";
            //ViewData["Age"] = 22;
            //ViewData["Course"] = "Computer Science";
            //ViewData["Marks"] = 85;

            //List<String> students = new List<String>()
            //{
            //    "Rahul", "Priya", "Amit", "Sneha"
            //};

            //ViewData["Students"] = students;

            //ViewBag.Name = "Rahul";
            //ViewBag.Age = 22;
            //ViewBag.Course = "Computer Science";
            //ViewBag.Marks = 85;

            //ViewBag.Students = students;

            //ViewData["Name"] = "Rahul";

            //ViewBag.Course = "C#";

            //TempData["Message"] = "Student registered successfully";

            //return RedirectToAction("Details");

            Student student = new Student
            {
                Id = 101,
                Name = "Rahul",
                Course = "C#",
                Marks = 85
            };

            return View(student);
        }

        [HttpGet]
        public IActionResult Create()
        {
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Create(Student student)
        {
            if (ModelState.IsValid)
            {
                return View("Details", student);
            }

            return View(student);
        }
    }
}