namespace SchoolManagement.API.DTOs.Classes
{
    public class ClassResponseDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Level { get; set; } = string.Empty;
        public string? RoomNumber { get; set; }
        public int TeacherId { get; set; }
        public string? TeacherName { get; set; }
        public int Capacity { get; set; }
        public int StudentCount { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public class ClassCreateDto
    {
        public string Name { get; set; } = string.Empty;
        public string Level { get; set; } = string.Empty;
        public string? RoomNumber { get; set; }
        public int TeacherId { get; set; }
        public int Capacity { get; set; }
    }
}
