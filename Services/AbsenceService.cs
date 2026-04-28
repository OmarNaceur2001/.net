using AutoMapper;
using Microsoft.EntityFrameworkCore;
using SchoolManagement.API.Data;
using SchoolManagement.API.DTOs.Absences;
using SchoolManagement.API.Models;

namespace SchoolManagement.API.Services
{
    public interface IAbsenceService
    {
        Task<List<AbsenceResponseDto>> GetAll(int? studentId = null);
        Task<List<AbsenceResponseDto>> GetByStudentId(int studentId);
        Task<AbsenceResponseDto?> GetById(int id);
        Task<AbsenceResponseDto> Create(AbsenceCreateDto dto);
        Task<bool> Update(int id, AbsenceCreateDto dto);
        Task<bool> Delete(int id);
        Task<AbsenceStatisticsDto> GetStatistics();
    }

    public class AbsenceService : IAbsenceService
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;

        public AbsenceService(ApplicationDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<List<AbsenceResponseDto>> GetAll(int? studentId = null)
        {
            var query = _context.Absences.Include(a => a.Student).AsQueryable();
            
            if (studentId.HasValue)
                query = query.Where(a => a.StudentId == studentId.Value);

            var absences = await query.OrderByDescending(a => a.Date).ToListAsync();
            return _mapper.Map<List<AbsenceResponseDto>>(absences);
        }

        public async Task<List<AbsenceResponseDto>> GetByStudentId(int studentId)
        {
            var absences = await _context.Absences
                .Include(a => a.Student)
                .Where(a => a.StudentId == studentId)
                .OrderByDescending(a => a.Date)
                .ToListAsync();

            return _mapper.Map<List<AbsenceResponseDto>>(absences);
        }

        public async Task<AbsenceResponseDto?> GetById(int id)
        {
            var absence = await _context.Absences.Include(a => a.Student).FirstOrDefaultAsync(a => a.Id == id);
            return _mapper.Map<AbsenceResponseDto>(absence);
        }

        public async Task<AbsenceResponseDto> Create(AbsenceCreateDto dto)
        {
            var absence = _mapper.Map<Absence>(dto);
            _context.Absences.Add(absence);
            await _context.SaveChangesAsync();
            return _mapper.Map<AbsenceResponseDto>(absence);
        }

        public async Task<bool> Update(int id, AbsenceCreateDto dto)
        {
            var absence = await _context.Absences.FindAsync(id);
            if (absence == null) return false;

            _mapper.Map(dto, absence);
            absence.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> Delete(int id)
        {
            var absence = await _context.Absences.FindAsync(id);
            if (absence == null) return false;

            _context.Absences.Remove(absence);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<AbsenceStatisticsDto> GetStatistics()
        {
            return new AbsenceStatisticsDto
            {
                TotalAbsences = await _context.Absences.CountAsync(),
                Justified = await _context.Absences.CountAsync(a => a.Status == "Justified"),
                Unjustified = await _context.Absences.CountAsync(a => a.Status == "Unjustified"),
                Pending = await _context.Absences.CountAsync(a => a.Status == "Pending")
            };
        }
    }
}
