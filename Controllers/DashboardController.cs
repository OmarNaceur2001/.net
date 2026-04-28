using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SchoolManagement.API.Services;

namespace SchoolManagement.API.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly IDashboardService _dashboardService;

        public DashboardController(IDashboardService dashboardService)
        {
            _dashboardService = dashboardService;
        }

        [Authorize(Roles = "Admin")]
        [HttpGet("admin")]
        public async Task<IActionResult> GetAdminStats()
        {
            var stats = await _dashboardService.GetAdminStats();
            return Ok(stats);
        }

        [HttpGet("user/{studentId}")]
        public async Task<IActionResult> GetUserStats(int studentId)
        {
            if (!User.IsInRole("Admin"))
            {
                var myStudentId = User.FindFirst("StudentId")?.Value;
                if (string.IsNullOrEmpty(myStudentId) || studentId != int.Parse(myStudentId))
                    return Forbid();
            }

            var stats = await _dashboardService.GetUserStats(studentId);
            return Ok(stats);
        }
    }
}
