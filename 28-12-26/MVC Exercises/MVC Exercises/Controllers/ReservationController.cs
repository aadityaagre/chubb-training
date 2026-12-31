using Microsoft.AspNetCore.Mvc;

namespace MVC_Exercises.Controllers
{
    public class ReservationController : Controller
    {
        public IActionResult Book()
        {
            TempData["Message"] = "Booking confirmed!";
            ViewData["HotelName"] = "Best Hotel";
            ViewBag.RoomType = "Standard";

            return RedirectToAction("Confirmation");
        }

        public IActionResult Confirmation()
        {
            return View();
        }
    }
}
