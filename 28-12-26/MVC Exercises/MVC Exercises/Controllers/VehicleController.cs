using Microsoft.AspNetCore.Mvc;
using MVC_Exercises.Models;

namespace MVC_Exercises.Controllers
{
    public class VehicleController : Controller
    {
        List<Vehicle> Vehicles = new List<Vehicle>
        {
            new Vehicle(101, "Yamaha", "R15", 2026, 190000),
            new Vehicle(102, "Royal Enfield", "Classic 350", 2025, 210000),
            new Vehicle(103, "TVS", "Apache RR310", 2026, 275000),
            new Vehicle(104, "Honda", "CB350", 2025, 215000),
            new Vehicle(105, "Suzuki", "Gixxer", 2026, 140000)
        };

        public IActionResult Bikes()
        {
            return View(Vehicles);
        }

        public IActionResult ExpensiveBikes()
        {
            var filteredVehicles = Vehicles.Where(vehicle => vehicle.Price > 200000);
            return View("Bikes", filteredVehicles);
        }
    }
}
