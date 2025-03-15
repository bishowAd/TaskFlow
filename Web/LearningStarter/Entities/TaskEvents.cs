using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace LearningStarter.Entities
{
    public class TaskEvent
    {
        public int Id { get; set; }
        public int TaskId { get; set; }
        public Taskes Taskes { get; set; }
        public int UserId { get; set; }
        public User User { get; set; }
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
            
            builder.HasOne(te => te.Taskes)
                .WithMany(t => t.TaskEvents)
                .HasForeignKey(te => te.TaskId)
                .OnDelete(DeleteBehavior.Restrict); 

            builder.HasOne(te => te.User)
                .WithMany(u => u.TaskEvents)
                .HasForeignKey(te => te.UserId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}