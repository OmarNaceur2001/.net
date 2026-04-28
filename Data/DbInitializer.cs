using BCrypt.Net;
using SchoolManagement.API.Models;

namespace SchoolManagement.API.Data
{
    public static class DbInitializer
    {
        public static void Initialize(ApplicationDbContext context)
        {
            context.Database.EnsureCreated();

            if (context.Users.Any()) return; // DB has been seeded

            // 1. Teachers
            var teachers = new Teacher[]
            {
                new Teacher { FirstName = "Jean", LastName = "Dupont", Email = "j.dupont@ecole.fr", Subject = "Mathématiques", Phone = "0102030405" },
                new Teacher { FirstName = "Marie", LastName = "Curie", Email = "m.curie@ecole.fr", Subject = "Physique-Chimie", Phone = "0607080910" },
                new Teacher { FirstName = "Albert", LastName = "Einstein", Email = "a.einstein@ecole.fr", Subject = "Sciences", Phone = "0504030201" }
            };
            context.Teachers.AddRange(teachers);
            context.SaveChanges();

            // 2. Classes
            var classes = new SchoolClass[]
            {
                new SchoolClass { Name = "6ème A", Level = "Collège", RoomNumber = "101", TeacherId = teachers[0].Id, Capacity = 30 },
                new SchoolClass { Name = "3ème B", Level = "Collège", RoomNumber = "202", TeacherId = teachers[1].Id, Capacity = 25 },
                new SchoolClass { Name = "Terminale S", Level = "Lycée", RoomNumber = "303", TeacherId = teachers[2].Id, Capacity = 20 }
            };
            context.SchoolClasses.AddRange(classes);
            context.SaveChanges();

            // 3. Students
            var students = new Student[]
            {
                new Student { FirstName = "Thomas", LastName = "Petit", Email = "eleve@ecole.fr", Phone = "0701020304", BirthDate = new DateTime(2008, 5, 12), SchoolClassId = classes[1].Id },
                new Student { FirstName = "Sophie", LastName = "Martin", Email = "s.martin@ecole.fr", Phone = "0705060708", BirthDate = new DateTime(2010, 8, 22), SchoolClassId = classes[0].Id },
                new Student { FirstName = "Lucas", LastName = "Bernard", Email = "l.bernard@ecole.fr", Phone = "0709101112", BirthDate = new DateTime(2006, 11, 30), SchoolClassId = classes[2].Id }
            };
            context.Students.AddRange(students);
            context.SaveChanges();

            // 4. Users
            var adminUser = new User
            {
                Email = "admin@ecole.fr",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("admin123"),
                FirstName = "Admin",
                LastName = "System",
                Role = "Admin"
            };

            var studentUser = new User
            {
                Email = "eleve@ecole.fr",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("eleve123"),
                FirstName = "Thomas",
                LastName = "Petit",
                Role = "User",
                StudentId = students[0].Id
            };

            context.Users.AddRange(adminUser, studentUser);
            context.SaveChanges();

            // 5. Absences
            var absences = new Absence[]
            {
                new Absence { StudentId = students[0].Id, Date = DateTime.Now.AddDays(-2), Reason = "Grippe", Duration = 8, Status = "Justified", Justification = "Certificat médical" },
                new Absence { StudentId = students[0].Id, Date = DateTime.Now.AddDays(-5), Reason = "Rendez-vous dentaire", Duration = 2, Status = "Unjustified" },
                new Absence { StudentId = students[1].Id, Date = DateTime.Now.AddDays(-1), Reason = "Transport en commun", Duration = 1, Status = "Pending" }
            };
            context.Absences.AddRange(absences);
            context.SaveChanges();
        }
    }
}
