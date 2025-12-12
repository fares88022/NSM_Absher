using Microsoft.AspNetCore.Mvc;
using NSM_Absher.Repositories;

namespace NSM_Absher.Controllers
{
    public class AlertsController : Controller
    {
        private readonly ISafetyAlertRepository _repo;

        public AlertsController(ISafetyAlertRepository repo)
        {
            _repo = repo;
        }

        public async Task<IActionResult> Index()
        {
            var alerts = await _repo.GetActiveAlertsAsync();
            return View(alerts);
        }
    }
}
