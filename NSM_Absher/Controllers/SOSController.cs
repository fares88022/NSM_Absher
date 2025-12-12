using Microsoft.AspNetCore.Mvc;
using NSM_Absher.Entities;
using NSM_Absher.Services;

namespace NSM_Absher.Controllers
{
    public class SOSController : Controller
    {
        private readonly ISOSService _sosService;

        public SOSController(ISOSService sosService)
        {
            _sosService = sosService;
        }

        [HttpGet]
        public IActionResult Create()
        {
            var model = new SOSRequest
            {
                Latitude = 24.7136,
                Longitude = 46.6753
            };

            return View(model);
        }

        [HttpPost]
        public async Task<IActionResult> Create(SOSRequest request)
        {
            // Ignore navigation properties that might cause validation errors
            ModelState.Remove("User");
            ModelState.Remove("AssignedPatrolUnit");

            if (ModelState.IsValid)
            {
                var created = await _sosService.CreateRequestAsync(request);
                return RedirectToAction("Status", new { id = created.Id });
            }
            
            // Log errors for debugging
            foreach (var modelState in ModelState.Values) {
                foreach (var error in modelState.Errors) {
                    Console.WriteLine($"Validation Error: {error.ErrorMessage}");
                }
            }

            return View(request);
        }

        [HttpGet]
        public IActionResult Status(int id)
        {
            // In real app, fetch object and pass to view
            ViewBag.RequestId = id;
            return View();
        }
    }
}
