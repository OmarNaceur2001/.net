using Microsoft.EntityFrameworkCore;
using SchoolManagement.API.Data;
using SchoolManagement.API.DTOs.Dashboard;

namespace SchoolManagement.API.Services
{
    public interface IDashboardService
    {
        Task<AdminDashboardDto> GetAdminStats();
        Task<UserDashboardDto> GetUserStats(int studentId);
    }

    public class DashboardService : IDashboardService
    {
        private readonly ApplicationDbContext _context;

        public DashboardService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<AdminDashboardDto> GetAdminStats()
        {
            var today = DateTime.Today;
            
            var stats = new AdminDashboardDto
            {
                TotalStudents = await _context.Students.CountAsync(),
                TotalTeachers = await _context.Teachers.CountAsync(),
                TotalClasses = await _context.SchoolClasses.CountAsync(),
                TotalAbsencesToday = await _context.Absences.CountAsync(a => a.Date.Date == today)
            };

            // Trend for last 7 days
            for (int i = 6; i >= 0; i--)
            {
                var date = today.AddDays(-i);
                var count = await _context.Absences.CountAsync(a => a.Date.Date == date.Date);
                stats.AbsenceTrend.Add(new AbsenceTrendDto
                {
                    Date = date.ToString("dd/MM"),
                    Count = count
                });
            }

            return stats;
        }

        public async Task<UserDashboardDto> GetUserStats(int studentId)
        {
            var absences = await _context.Absences
                .Where(a => a.StudentId == studentId)
                .OrderByDescending(a => a.Date)
                .ToListAsync();

            return new UserDashboardDto
            {
                MyTotalAbsences = absences.Count,
                MyPendingAbsences = absences.Count(a => a.Status == "Pending"),
                RecentAbsences = absences.Take(5).Select(a => new RecentAbsenceDto
                {
                    Date = a.Date,
                    Reason = a.Reason,
                    Status = a.Status
                }).ToList()
            };
        }
    }
}
