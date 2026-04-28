using AutoMapper;
using SchoolManagement.API.DTOs.Absences;
using SchoolManagement.API.DTOs.Auth;
using SchoolManagement.API.DTOs.Classes;
using SchoolManagement.API.DTOs.Students;
using SchoolManagement.API.DTOs.Teachers;
using SchoolManagement.API.Models;

namespace SchoolManagement.API.Mappings
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            // User
            CreateMap<User, UserDto>();

            // Student
            CreateMap<Student, StudentResponseDto>()
                .ForMember(dest => dest.ClassName, opt => opt.MapFrom(src => src.Class != null ? src.Class.Name : null));
            CreateMap<StudentCreateDto, Student>();

            // Teacher
            CreateMap<Teacher, TeacherResponseDto>();
            CreateMap<TeacherCreateDto, Teacher>();

            // Class
            CreateMap<SchoolClass, ClassResponseDto>()
                .ForMember(dest => dest.TeacherName, opt => opt.MapFrom(src => src.Teacher != null ? $"{src.Teacher.FirstName} {src.Teacher.LastName}" : null))
                .ForMember(dest => dest.StudentCount, opt => opt.MapFrom(src => src.Students.Count));
            CreateMap<ClassCreateDto, SchoolClass>();

            // Absence
            CreateMap<Absence, AbsenceResponseDto>()
                .ForMember(dest => dest.StudentName, opt => opt.MapFrom(src => src.Student != null ? $"{src.Student.FirstName} {src.Student.LastName}" : null));
            CreateMap<AbsenceCreateDto, Absence>();
        }
    }
}
