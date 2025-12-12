using Microsoft.AspNetCore.Mvc;
using NSM_Absher.Repositories;

namespace NSM_Absher.Controllers
{
    public class MapController : Controller
    {
        private readonly IPoliceStationRepository _policeRepo;
        private readonly IHospitalRepository _hospitalRepo;
        private readonly IPatrolUnitRepository _patrolRepo;

        public MapController(IPoliceStationRepository policeRepo, IHospitalRepository hospitalRepo, IPatrolUnitRepository patrolRepo)
        {
            _policeRepo = policeRepo;
            _hospitalRepo = hospitalRepo;
            _patrolRepo = patrolRepo;
        }

        public IActionResult Index()
        {
            return View();
        }

        [HttpGet]
        public async Task<IActionResult> GetNearbyLocations(double lat, double lng)
        {
            // Simulate nearby logic
            var stations = await _policeRepo.GetAllAsync();
            var hospitals = await _hospitalRepo.GetAllAsync();
            var units = await _patrolRepo.GetAllAsync();

            return Json(new { stations, hospitals, units });
        }
    }
}
