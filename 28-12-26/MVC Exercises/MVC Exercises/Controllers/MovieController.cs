using Microsoft.AspNetCore.Mvc;

namespace MVC_Exercises.Controllers
{
    public class MovieController : Controller
    {
        public IActionResult Index()
        {
            ViewData["MovieName"] = "Interstellar";
            ViewData["Director"] = "Christopher Nolan";
            ViewData["Genre"] = "Science Fiction";
            ViewData["Duration"] = 169;
            ViewData["ReleaseYear"] = 2014;

            return View();
        }

        public IActionResult Recommendations()
        {
            ViewBag.Movies = new List<string>()
            {
                "Movie 1", "Movie 2", "Movie 3", "Movie 4", "Movie 5"
            };

            return View();
        }
    }
}