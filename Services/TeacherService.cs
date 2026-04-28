using AutoMapper;
using Microsoft.EntityFrameworkCore;
using SchoolManagement.API.Data;
using SchoolManagement.API.DTOs.Common;
using SchoolManagement.API.DTOs.Teachers;
using SchoolManagement.API.Models;

namespace SchoolManagement.API.Services
{
    public interface ITeacherService
    {
        Task<PagedResult<TeacherResponseDto>> GetAll(int page, int pageSize);
        Task<TeacherResponseDto?> GetById(int id);
        Task<TeacherResponseDto> Create(TeacherCreateDto dto);
        Task<bool> Update(int id, TeacherCreateDto dto);
        Task<bool> Delete(int id);
    }

    public class TeacherService : ITeacherService
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;

        public TeacherService(ApplicationDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<PagedResult<TeacherResponseDto>> GetAll(int page, int pageSize)
        {
            var query = _context.Teachers.AsQueryable();
            var total = await query.CountAsync();
            var items = await query.Skip((page - 1) * pageSize).Take(pageSize).ToListAsync();

            return new PagedResult<TeacherResponseDto>
            {
                Items = _mapper.Map<List<TeacherResponseDto>>(items),
                TotalCount = total,
                PageNumber = page,
                PageSize = pageSize
            };
        }

        public async Task<TeacherResponseDto?> GetById(int id)
        {
            var teacher = await _context.Teachers.FindAsync(id);
            return _mapper.Map<TeacherResponseDto>(teacher);
        }

        public async Task<TeacherResponseDto> Create(TeacherCreateDto dto)
        {
            var teacher = _mapper.Map<Teacher>(dto);
            _context.Teachers.Add(teacher);
            await _context.SaveChangesAsync();
            return _mapper.Map<TeacherResponseDto>(teacher);
        }

        public async Task<bool> Update(int id, TeacherCreateDto dto)
        {
            var teacher = await _context.Teachers.FindAsync(id);
            if (teacher == null) return false;

            _mapper.Map(dto, teacher);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> Delete(int id)
        {
            var teacher = await _context.Teachers.FindAsync(id);
            if (teacher == null) return false;

            _context.Teachers.Remove(teacher);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
