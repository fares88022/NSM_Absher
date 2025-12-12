using Microsoft.AspNetCore.Mvc;
using NSM_Absher.Entities;
using NSM_Absher.Repositories;
using NSM_Absher.Services;

namespace NSM_Absher.Areas.Operator.Controllers
{
    [Area("Operator")]
    public class DashboardController : Controller
    {
        private readonly ISOSRequestRepository _repo;
        private readonly ISOSService _service;

        public DashboardController(ISOSRequestRepository repo, ISOSService service)
        {
            _repo = repo;
            _service = service;
        }

        public async Task<IActionResult> Index()
        {
            var requests = await _repo.GetActiveRequestsAsync();
            return View(requests);
        }

        [HttpPost]
        public async Task<IActionResult> UpdateStatus(int id, SOSStatus status)
        {
            await _service.UpdateStatusAsync(id, status);
            return RedirectToAction(nameof(Index));
        }
    }
}
