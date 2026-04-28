namespace SchoolManagement.API.DTOs.Absences
{
    public class AbsenceResponseDto
    {
        public int Id { get; set; }
        public int StudentId { get; set; }
        public string? StudentName { get; set; }
        public DateTime Date { get; set; }
        public string Reason { get; set; } = string.Empty;
        public int Duration { get; set; }
        public string Status { get; set; } = string.Empty;
        public string? Justification { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public class AbsenceCreateDto
    {
        public int StudentId { get; set; }
        public DateTime Date { get; set; }
        public string Reason { get; set; } = string.Empty;
        public int Duration { get; set; }
        public string Status { get; set; } = "Pending";
        public string? Justification { get; set; }
    }

    public class AbsenceStatisticsDto
    {
        public int TotalAbsences { get; set; }
        public int Justified { get; set; }
        public int Unjustified { get; set; }
        public int Pending { get; set; }
    }
}
