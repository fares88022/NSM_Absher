using Microsoft.AspNetCore.Mvc;
using NSM_Absher.Entities;
using NSM_Absher.Repositories;

namespace NSM_Absher.Areas.Admin.Controllers
{
    [Area("Admin")]
    public class SafetyAlertsController : Controller
    {
        private readonly ISafetyAlertRepository _repo;

        public SafetyAlertsController(ISafetyAlertRepository repo)
        {
            _repo = repo;
        }

        public async Task<IActionResult> Index()
        {
            // Admin should probably see ALL alerts?? But existing repo method is GetActiveAlertsAsync.
            // For now, let's just use GetAllAsync from base repo if possible, but IRepo<T> has GetAllAsync.
            // Wait, SafetyAlertRepository implements ISafetyAlertRepository which inherits IRepository<T>.
            // So, _repo.GetAllAsync() is available.
            var items = await _repo.GetAllAsync();
            return View(items);
        }

        public IActionResult Create()
        {
            return View();
        }

        [HttpPost]
        public async Task<IActionResult> Create(SafetyAlert alert)
        {
            if (ModelState.IsValid)
            {
                alert.CreatedAt = DateTime.UtcNow;
                await _repo.AddAsync(alert);
                return RedirectToAction(nameof(Index));
            }
            return View(alert);
        }
    }
}
