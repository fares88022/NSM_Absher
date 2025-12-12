using Microsoft.AspNetCore.SignalR;
using NSM_Absher.Entities;
using NSM_Absher.Hubs;
using NSM_Absher.Repositories;
using System.Threading.Tasks;

namespace NSM_Absher.Services
{
    public interface ISOSService
    {
        Task<SOSRequest> CreateRequestAsync(SOSRequest request);
        Task UpdateStatusAsync(int requestId, SOSStatus status, int? patrolUnitId = null);
    }

    public class SOSService : ISOSService
    {
        private readonly ISOSRequestRepository _repository;
        private readonly IHubContext<SafetyHub> _hubContext;

        public SOSService(ISOSRequestRepository repository, IHubContext<SafetyHub> hubContext)
        {
            _repository = repository;
            _hubContext = hubContext;
        }

        public async Task<SOSRequest> CreateRequestAsync(SOSRequest request)
        {
            request.CreatedAt = DateTime.UtcNow;
            request.Status = SOSStatus.Pending;
            
            await _repository.AddAsync(request);

            // Notify Operators
            await _hubContext.Clients.Group("Operators").SendAsync("ReceiveNewRequest", request);

            return request;
        }

        public async Task UpdateStatusAsync(int requestId, SOSStatus status, int? patrolUnitId = null)
        {
            var request = await _repository.GetByIdAsync(requestId);
            if (request == null) return;

            request.Status = status;
            request.UpdatedAt = DateTime.UtcNow;
            if (patrolUnitId.HasValue)
            {
                request.AssignedPatrolUnitId = patrolUnitId.Value;
            }

            await _repository.UpdateAsync(request);

            // Notify Citizen
            await _hubContext.Clients.Group($"Request_{requestId}").SendAsync("ReceiveStatusUpdate", status.ToString());
            
            // Notify Operators (to update dashboard)
            await _hubContext.Clients.Group("Operators").SendAsync("RequestUpdated", request);
        }
    }
}
