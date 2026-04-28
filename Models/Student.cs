using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SchoolManagement.API.Models
{
    public class Student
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
        public DateTime BirthDate { get; set; }

        [Required]
        public int SchoolClassId { get; set; }

        [ForeignKey("SchoolClassId")]
        public SchoolClass? Class { get; set; }

        public ICollection<Absence> Absences { get; set; } = new List<Absence>();

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
