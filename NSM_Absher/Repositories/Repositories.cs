using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using NSM_Absher.Data;
using NSM_Absher.Entities;

namespace NSM_Absher.Repositories
{
    public interface IRepository<T> where T : class
    {
        Task<IEnumerable<T>> GetAllAsync();
        Task<T?> GetByIdAsync(int id);
        Task AddAsync(T entity);
        Task UpdateAsync(T entity);
        Task DeleteAsync(int id);
    }

    public class Repository<T> : IRepository<T> where T : class
    {
        protected readonly AppDbContext _context;
        protected readonly DbSet<T> _dbSet;

        public Repository(AppDbContext context)
        {
            _context = context;
            _dbSet = _context.Set<T>();
        }

        public async Task<IEnumerable<T>> GetAllAsync()
        {
            return await _dbSet.ToListAsync();
        }

        public async Task<T?> GetByIdAsync(int id)
        {
            return await _dbSet.FindAsync(id);
        }

        public async Task AddAsync(T entity)
        {
            await _dbSet.AddAsync(entity);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateAsync(T entity)
        {
            _dbSet.Update(entity);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var entity = await GetByIdAsync(id);
            if (entity != null)
            {
                _dbSet.Remove(entity);
                await _context.SaveChangesAsync();
            }
        }
    }

    public interface ISOSRequestRepository : IRepository<SOSRequest> {
        Task<IEnumerable<SOSRequest>> GetActiveRequestsAsync();
    }

    public class SOSRequestRepository : Repository<SOSRequest>, ISOSRequestRepository
    {
        public SOSRequestRepository(AppDbContext context) : base(context) { }

        public async Task<IEnumerable<SOSRequest>> GetActiveRequestsAsync()
        {
             return await _context.SOSRequests
                .Include(r => r.User)
                .Include(r => r.AssignedPatrolUnit)
                .Where(r => r.Status != SOSStatus.Closed)
                .OrderByDescending(r => r.CreatedAt)
                .ToListAsync();
        }
    }

    public interface ISafetyAlertRepository : IRepository<SafetyAlert> { 
        Task<IEnumerable<SafetyAlert>> GetActiveAlertsAsync(); 
    }
    public class SafetyAlertRepository : Repository<SafetyAlert>, ISafetyAlertRepository
    {
         public SafetyAlertRepository(AppDbContext context) : base(context) { }
         public async Task<IEnumerable<SafetyAlert>> GetActiveAlertsAsync() => await _context.SafetyAlerts.Where(a => a.IsActive).ToListAsync();
    }

    public interface IPoliceStationRepository : IRepository<PoliceStation> { }
    public class PoliceStationRepository : Repository<PoliceStation>, IPoliceStationRepository
    {
        public PoliceStationRepository(AppDbContext context) : base(context) { }
    }
    
    public interface IHospitalRepository : IRepository<Hospital> { }
    public class HospitalRepository : Repository<Hospital>, IHospitalRepository
    {
        public HospitalRepository(AppDbContext context) : base(context) { }
    }
    
    public interface IPatrolUnitRepository : IRepository<PatrolUnit> { }
    public class PatrolUnitRepository : Repository<PatrolUnit>, IPatrolUnitRepository
    {
        public PatrolUnitRepository(AppDbContext context) : base(context) { }
    }
}
