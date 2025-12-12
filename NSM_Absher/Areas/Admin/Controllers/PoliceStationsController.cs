using Microsoft.AspNetCore.Mvc;
using NSM_Absher.Entities;
using NSM_Absher.Repositories;

namespace NSM_Absher.Areas.Admin.Controllers
{
    [Area("Admin")]
    public class PoliceStationsController : Controller
    {
        private readonly IPoliceStationRepository _repo;

        public PoliceStationsController(IPoliceStationRepository repo)
        {
            _repo = repo;
        }

        public async Task<IActionResult> Index()
        {
            var items = await _repo.GetAllAsync();
            return View(items);
        }

        public IActionResult Create()
        {
            return View();
        }

        [HttpPost]
        public async Task<IActionResult> Create(PoliceStation station)
        {
            if (ModelState.IsValid)
            {
                await _repo.AddAsync(station);
                return RedirectToAction(nameof(Index));
            }
            return View(station);
        }
    }
}
