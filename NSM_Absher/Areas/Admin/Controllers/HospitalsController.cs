using Microsoft.AspNetCore.Mvc;
using NSM_Absher.Entities;
using NSM_Absher.Repositories;

namespace NSM_Absher.Areas.Admin.Controllers
{
    [Area("Admin")]
    public class HospitalsController : Controller
    {
        private readonly IHospitalRepository _repo;

        public HospitalsController(IHospitalRepository repo)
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
        public async Task<IActionResult> Create(Hospital hospital)
        {
            if (ModelState.IsValid)
            {
                await _repo.AddAsync(hospital);
                return RedirectToAction(nameof(Index));
            }
            return View(hospital);
        }
    }
}
