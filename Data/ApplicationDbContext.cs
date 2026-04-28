using Microsoft.EntityFrameworkCore;
using SchoolManagement.API.Models;

namespace SchoolManagement.API.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Student> Students { get; set; }
        public DbSet<Teacher> Teachers { get; set; }
        public DbSet<SchoolClass> SchoolClasses { get; set; }
        public DbSet<Absence> Absences { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // User configuration
            modelBuilder.Entity<User>(entity => {
                entity.HasIndex(e => e.Email).IsUnique();
            });

            // Student configuration
            modelBuilder.Entity<Student>(entity => {
                entity.HasIndex(e => e.Email).IsUnique();
                entity.HasOne(s => s.Class)
                    .WithMany(c => c.Students)
                    .HasForeignKey(s => s.SchoolClassId)
                    .OnDelete(DeleteBehavior.Restrict);
            });

            // Teacher configuration
            modelBuilder.Entity<Teacher>(entity => {
                entity.HasIndex(e => e.Email).IsUnique();
            });

            // SchoolClass configuration
            modelBuilder.Entity<SchoolClass>(entity => {
                entity.HasOne(c => c.Teacher)
                    .WithMany(t => t.Classes)
                    .HasForeignKey(c => c.TeacherId)
                    .OnDelete(DeleteBehavior.Restrict);
            });

            // Absence configuration
            modelBuilder.Entity<Absence>(entity => {
                entity.HasOne(a => a.Student)
                    .WithMany(s => s.Absences)
                    .HasForeignKey(a => a.StudentId)
                    .OnDelete(DeleteBehavior.Cascade);
            });
        }
    }
}
