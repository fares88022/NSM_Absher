using Microsoft.AspNetCore.Mvc;
using NSM_Absher.Entities;
using NSM_Absher.Repositories;

namespace NSM_Absher.Areas.Admin.Controllers
{
    [Area("Admin")]
    public class PatrolUnitsController : Controller
    {
        private readonly IPatrolUnitRepository _repo;

        public PatrolUnitsController(IPatrolUnitRepository repo)
        {
            _repo = repo;
        }

        public async Task<IActionResult> Index()
        {
            return View(await _repo.GetAllAsync());
        }

        public IActionResult Create()
        {
            return View();
        }

        [HttpPost]
        public async Task<IActionResult> Create(PatrolUnit unit)
        {
            if (ModelState.IsValid)
            {
                await _repo.AddAsync(unit);
                return RedirectToAction(nameof(Index));
            }
            return View(unit);
        }
    }
}
