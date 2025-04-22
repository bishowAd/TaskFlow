using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
//using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.VisualBasic;

namespace LearningStarter.Entities;

public class Taskes
{
    public int Id { get; set; }
    public string Title { get; set; }
    public string Description { get; set; }
    public int ProjectId { get; set; }
    public Project Project { get; set; }
    public int? AssignedToUserId { get; set; }
    public User AssignedToUser { get; set; }
    public int? SprintId { get; set; }
    public Sprint Sprint { get; set; }
    
    public int? StatusId { get; set; }
    public TaskStatuses TaskStatuses { get; set; }
    public DateTime DueDate { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
    public DateTimeOffset UpdatedDate { get; set; }
    
    public ICollection<TaskEvent> TaskEvents { get; set; }
    public ICollection<TimeEntry> TimeEntries { get; set; }
    

}

public class TaskCreateDto
{
    [Required]
    public string Title { get; set; }
    public string Description { get; set; }
    public int ProjectId { get; set; }
    public int? AssignedToUserId { get; set; }
    public int? SprintId { get; set; }
    
    public int? StatusId { get; set; }
    public DateTime DueDate { get; set; }
}

public class TaskUpdateDto
{
    public string Title { get; set; }
    public string Description { get; set; }
    public DateTime DueDate { get; set; }
    public int ProjectId { get; set; }
    public int? AssignedToUserId { get; set; }
    public int? SprintId { get; set; }
    public int? StatusId { get; set; }
}

public class TaskGetDto
{
    public int Id { get; set; }
    public string Title { get; set; }
    public string Description { get; set; }
    public int ProjectId { get; set; }
    public int? AssignedToUserId { get; set; }
    public int? SprintId { get; set; }
    public int? StatusId { get; set; }
    public DateTime DueDate { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
    public DateTimeOffset UpdatedDate { get; set; }
}

public class TaskesEntityConfiguration : IEntityTypeConfiguration<Taskes>
{
    public void Configure(EntityTypeBuilder<Taskes> builder)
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
