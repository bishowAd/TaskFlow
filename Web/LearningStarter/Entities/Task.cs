using System;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.VisualBasic;

namespace LearningStarter.Entities;

public class Task
{
    public int Id { get; set; }
    public string Title { get; set; }
    public string Description { get; set; }
    public int ProjectId { get; set; }
    public Project Project { get; set; }
    public int AssignedToUserId { get; set; }
    public User User { get; set; }
    public int SprintId { get; set; }
    public Sprint Sprint { get; set; }
    
    public int StatusId { get; set; }
    public TaskStatus TaskStatus { get; set; }
    public DateTime DueDate { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
    public DateTimeOffset UpdatedDate { get; set; }
}

public class TaskCreateDto
{
    public string Title { get; set; }
    public string Description { get; set; }
    public int ProjectId { get; set; }
    public int AssignedToUserId { get; set; }
    public int SprintId { get; set; }
    public DateTime DueDate { get; set; }
}

public class TaskUpdateDto
{
    public string Title { get; set; }
    public string Description { get; set; }
    public DateTime DueDate { get; set; }
}

public class TaskGetDto
{
    public int Id { get; set; }
    public string Title { get; set; }
    public string Description { get; set; }
    public int ProjectId { get; set; }
    public int AssignedToUserId { get; set; }
    public int SprintId { get; set; }
    public DateTime DueDate { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
    public DateTimeOffset UpdatedDate { get; set; }
}

public class TaskEntityConfiguration : IEntityTypeConfiguration<Task>
{
    public void Configure(EntityTypeBuilder<Task> builder)
    {
        builder.ToTable("Tasks");
        builder
            .HasOne(t => t.Project)
            .WithMany(s => s.Tasks)  
            .HasForeignKey(t => t.ProjectId)
            .OnDelete(DeleteBehavior.Restrict);  

        builder
            .HasOne(t => t.Sprint)
            .WithMany(s => s.Tasks) 
            .HasForeignKey(t => t.SprintId)
            .OnDelete(DeleteBehavior.Restrict); 
        
    }
}
