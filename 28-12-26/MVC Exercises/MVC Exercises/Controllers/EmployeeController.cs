using Microsoft.AspNetCore.Mvc;
using MVC_Exercises.Models;

namespace MVC_Exercises.Controllers
{
    public class EmployeeController : Controller
    {
        [HttpGet]
        public IActionResult Register()
        {
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Register(Employee emp)
        {
            if (ModelState.IsValid)
            {
                return View("Details", emp);
            }

            return View(emp);
        }
    }
}
