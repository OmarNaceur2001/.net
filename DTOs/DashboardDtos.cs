namespace SchoolManagement.API.DTOs.Dashboard
{
    public class AdminDashboardDto
    {
        public int TotalStudents { get; set; }
        public int TotalTeachers { get; set; }
        public int TotalClasses { get; set; }
        public int TotalAbsencesToday { get; set; }
        public List<AbsenceTrendDto> AbsenceTrend { get; set; } = new();
    }

    public class UserDashboardDto
    {
        public int MyTotalAbsences { get; set; }
        public int MyPendingAbsences { get; set; }
        public List<RecentAbsenceDto> RecentAbsences { get; set; } = new();
    }

    public class AbsenceTrendDto
    {
        public string Date { get; set; } = string.Empty;
        public int Count { get; set; }
    }

    public class RecentAbsenceDto
    {
        public DateTime Date { get; set; }
        public string Reason { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
    }
}
