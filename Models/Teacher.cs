using System.ComponentModel.DataAnnotations;

namespace SchoolManagement.API.Models
{
    public class Teacher
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [StringLength(50)]
        public string FirstName { get; set; } = string.Empty;

        [Required]
        [StringLength(50)]
        public string LastName { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        [StringLength(100)]
        public string Email { get; set; } = string.Empty;

        [Phone]
        [StringLength(20)]
        public string? Phone { get; set; }

        [Required]
        [StringLength(100)]
        public string Subject { get; set; } = string.Empty;

        public ICollection<SchoolClass> Classes { get; set; } = new List<SchoolClass>();

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
