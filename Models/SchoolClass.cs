using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SchoolManagement.API.Models
{
    public class SchoolClass
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [StringLength(50)]
        public string Name { get; set; } = string.Empty;

        [Required]
        [StringLength(50)]
        public string Level { get; set; } = string.Empty;

        [StringLength(20)]
        public string? RoomNumber { get; set; }

        [Required]
        public int TeacherId { get; set; }

        [ForeignKey("TeacherId")]
        public Teacher? Teacher { get; set; }

        public int Capacity { get; set; }

        public ICollection<Student> Students { get; set; } = new List<Student>();

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
