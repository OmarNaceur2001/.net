using AutoMapper;
using Microsoft.EntityFrameworkCore;
using SchoolManagement.API.Data;
using SchoolManagement.API.DTOs.Common;
using SchoolManagement.API.DTOs.Students;
using SchoolManagement.API.Models;

namespace SchoolManagement.API.Services
{
    public interface IStudentService
    {
        Task<PagedResult<StudentResponseDto>> GetAll(string? searchTerm, int page, int pageSize);
        Task<StudentResponseDto?> GetById(int id);
        Task<StudentResponseDto> Create(StudentCreateDto dto);
        Task<bool> Update(int id, StudentCreateDto dto);
        Task<bool> Delete(int id);
    }

    public class StudentService : IStudentService
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;

        public StudentService(ApplicationDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<PagedResult<StudentResponseDto>> GetAll(string? searchTerm, int page, int pageSize)
        {
            var query = _context.Students.Include(s => s.Class).AsQueryable();

            if (!string.IsNullOrWhiteSpace(searchTerm))
            {
                searchTerm = searchTerm.ToLower();
                query = query.Where(s => s.FirstName.ToLower().Contains(searchTerm) || 
                                       s.LastName.ToLower().Contains(searchTerm) || 
                                       s.Email.ToLower().Contains(searchTerm));
            }

            var total = await query.CountAsync();
            var items = await query.Skip((page - 1) * pageSize)
                                   .Take(pageSize)
                                   .ToListAsync();

            return new PagedResult<StudentResponseDto>
            {
                Items = _mapper.Map<List<StudentResponseDto>>(items),
                TotalCount = total,
                PageNumber = page,
                PageSize = pageSize
            };
        }

        public async Task<StudentResponseDto?> GetById(int id)
        {
            var student = await _context.Students.Include(s => s.Class).FirstOrDefaultAsync(s => s.Id == id);
            return _mapper.Map<StudentResponseDto>(student);
        }

        public async Task<StudentResponseDto> Create(StudentCreateDto dto)
        {
            var student = _mapper.Map<Student>(dto);
            _context.Students.Add(student);
            await _context.SaveChangesAsync();
            return _mapper.Map<StudentResponseDto>(student);
        }

        public async Task<bool> Update(int id, StudentCreateDto dto)
        {
            var student = await _context.Students.FindAsync(id);
            if (student == null) return false;

            _mapper.Map(dto, student);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> Delete(int id)
        {
            var student = await _context.Students.FindAsync(id);
            if (student == null) return false;

            _context.Students.Remove(student);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
