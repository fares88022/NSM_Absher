using Microsoft.AspNetCore.SignalR;
using System.Threading.Tasks;

namespace NSM_Absher.Hubs
{
    public class SafetyHub : Hub
    {
        // Method for citizens to join their own group for updates
        public async Task JoinRequestGroup(int requestId)
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, $"Request_{requestId}");
        }

        // Method for operators to join the "AllRequests" group
        public async Task JoinOperatorGroup()
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, "Operators");
        }
    }
}
