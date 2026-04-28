using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SchoolManagement.API.DTOs.Absences;
using SchoolManagement.API.Services;
using System.Security.Claims;

namespace SchoolManagement.API.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class AbsencesController : ControllerBase
    {
        private readonly IAbsenceService _absenceService;

        public AbsencesController(IAbsenceService absenceService)
        {
            _absenceService = absenceService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            if (User.IsInRole("Admin"))
            {
                var result = await _absenceService.GetAll();
                return Ok(result);
            }
            else
            {
                var studentIdClaim = User.FindFirst("StudentId")?.Value;
                if (string.IsNullOrEmpty(studentIdClaim)) return Forbid();
                
                var studentId = int.Parse(studentIdClaim);
                var result = await _absenceService.GetByStudentId(studentId);
                return Ok(result);
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var absence = await _absenceService.GetById(id);
            if (absence == null) return NotFound();

            if (!User.IsInRole("Admin"))
            {
                var studentIdClaim = User.FindFirst("StudentId")?.Value;
                if (string.IsNullOrEmpty(studentIdClaim) || absence.StudentId != int.Parse(studentIdClaim))
                    return Forbid();
            }

            return Ok(absence);
        }

        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] AbsenceCreateDto dto)
        {
            var result = await _absenceService.Create(dto);
            return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] AbsenceCreateDto dto)
        {
            var success = await _absenceService.Update(id, dto);
            if (!success) return NotFound();
            return NoContent();
        }

        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var success = await _absenceService.Delete(id);
            if (!success) return NotFound();
            return NoContent();
        }

        [HttpGet("student/{studentId}")]
        public async Task<IActionResult> GetByStudent(int studentId)
        {
            if (!User.IsInRole("Admin"))
            {
                var myStudentId = User.FindFirst("StudentId")?.Value;
                if (string.IsNullOrEmpty(myStudentId) || studentId != int.Parse(myStudentId))
                    return Forbid();
            }

            var result = await _absenceService.GetByStudentId(studentId);
            return Ok(result);
        }

        [Authorize(Roles = "Admin")]
        [HttpGet("statistics")]
        public async Task<IActionResult> GetStatistics()
        {
            var stats = await _absenceService.GetStatistics();
            return Ok(stats);
        }
    }
}
