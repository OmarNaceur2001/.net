using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SchoolManagement.API.Models
{
    public class User
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [EmailAddress]
        [StringLength(100)]
        public string Email { get; set; } = string.Empty;

        [Required]
        public string PasswordHash { get; set; } = string.Empty;

        [Required]
        [StringLength(50)]
        public string FirstName { get; set; } = string.Empty;

        [Required]
        [StringLength(50)]
        public string LastName { get; set; } = string.Empty;

        [Required]
        public string Role { get; set; } = "User"; // Admin, User

        public int? StudentId { get; set; }
        
        [ForeignKey("StudentId")]
        public Student? AssociatedStudent { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
