using AutoMapper;
using Microsoft.EntityFrameworkCore;
using SchoolManagement.API.Data;
using SchoolManagement.API.DTOs.Classes;
using SchoolManagement.API.Models;

namespace SchoolManagement.API.Services
{
    public interface IClassService
    {
        Task<List<ClassResponseDto>> GetAll();
        Task<ClassResponseDto?> GetById(int id);
        Task<ClassResponseDto> Create(ClassCreateDto dto);
        Task<bool> Update(int id, ClassCreateDto dto);
        Task<bool> Delete(int id);
    }

    public class ClassService : IClassService
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;

        public ClassService(ApplicationDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<List<ClassResponseDto>> GetAll()
        {
            var classes = await _context.SchoolClasses
                .Include(c => c.Teacher)
                .Include(c => c.Students)
                .ToListAsync();

            return _mapper.Map<List<ClassResponseDto>>(classes);
        }

        public async Task<ClassResponseDto?> GetById(int id)
        {
            var schoolClass = await _context.SchoolClasses
                .Include(c => c.Teacher)
                .Include(c => c.Students)
                .FirstOrDefaultAsync(c => c.Id == id);

            return _mapper.Map<ClassResponseDto>(schoolClass);
        }

        public async Task<ClassResponseDto> Create(ClassCreateDto dto)
        {
            var schoolClass = _mapper.Map<SchoolClass>(dto);
            _context.SchoolClasses.Add(schoolClass);
            await _context.SaveChangesAsync();
            return _mapper.Map<ClassResponseDto>(schoolClass);
        }

        public async Task<bool> Update(int id, ClassCreateDto dto)
        {
            var schoolClass = await _context.SchoolClasses.FindAsync(id);
            if (schoolClass == null) return false;

            _mapper.Map(dto, schoolClass);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> Delete(int id)
        {
            var schoolClass = await _context.SchoolClasses.FindAsync(id);
            if (schoolClass == null) return false;

            _context.SchoolClasses.Remove(schoolClass);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
