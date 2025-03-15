using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace LearningStarter.Entities
{
    public class ProjectUser
    {
        public int ProjectId { get; set; }
        public Project Project { get; set; }
        public int UserId { get; set; }
        public User User { get; set; }

        public DateTimeOffset CreatedAt { get; set; } 
    }

    public class ProjectUserGetDto
    {
        public int ProjectId { get; set; }
        public int UserId { get; set; }
        public DateTimeOffset CreatedAt { get; set; }
    }

    public class ProjectUserCreateDto
    {
        public int ProjectId { get; set; }
        public int UserId { get; set; }
    }

    
    public class ProjectUserUpdateDto
    {
        public int NewProjectId { get; set; }
        public int NewUserId { get; set; }
    }

    public class ProjectUserEntityTypeConfiguration : IEntityTypeConfiguration<ProjectUser>
    {
        public void Configure(EntityTypeBuilder<ProjectUser> builder)
        {
            builder.ToTable("ProjectUsers");

            builder.HasKey(e => new { e.ProjectId, e.UserId });

            builder.Property(e => e.CreatedAt)
                .HasDefaultValueSql("CURRENT_TIMESTAMP");
        }
    }
}