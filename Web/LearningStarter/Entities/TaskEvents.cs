using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace LearningStarter.Entities
{
    public class TaskEvent
    {
        public int Id { get; set; }
        public int TaskId { get; set; }
        public int UserId { get; set; }
        public string EventDescription { get; set; }
        public DateTimeOffset CreatedAt { get; set; } 
    }

    public class TaskEventGetDto
    {
        public int Id { get; set; }
        public int TaskId { get; set; }
        public int UserId { get; set; }
        public string EventDescription { get; set; }
        public DateTimeOffset CreatedAt { get; set; }
    }

    public class TaskEventCreateDto
    {
        public int TaskId { get; set; }
        public int UserId { get; set; }
        public string EventDescription { get; set; }
    }
    
    public class TaskEventUpdateDto
    {
        public int TaskId { get; set; }
        public int UserId { get; set; }
        public string EventDescription { get; set; }
    }

    public class TaskEventEntityTypeConfiguration : IEntityTypeConfiguration<TaskEvent>
    {
        public void Configure(EntityTypeBuilder<TaskEvent> builder)
        {
            builder.ToTable("TaskEvents");

            builder.HasKey(e => e.Id);

            builder.Property(e => e.EventDescription)
                .IsRequired()
                .HasMaxLength(500);

            builder.Property(e => e.CreatedAt)
                .HasDefaultValueSql("CURRENT_TIMESTAMP");
        }
    }
}