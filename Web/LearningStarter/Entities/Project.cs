using System;
using System.Collections.Generic;
//using System.ComponentModel.DataAnnotations;
//using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
namespace LearningStarter.Entities;
using Microsoft.EntityFrameworkCore.Metadata;


public class Project
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Description { get; set; }
    public DateTimeOffset CreateDate { get; set; }
    public DateTimeOffset UpdateDate { get; set; }
    public DateTime EndDate { get; set; }
    
    public bool IsCompleted { get; set; }
    
    public ICollection<ProjectUser> ProjectUsers { get; set; }
    public ICollection<ProjectOwner> ProjectOwners { get; set; }
    public ICollection<Sprint> Sprints { get; set; }
    public IEnumerable<Taskes> Tasks { get; set; }
    
   
}

public class ProjectCreateDto
{
    public string Name { get; set; }
    public string Description { get; set; } 
    
    public DateTimeOffset CreateDate { get; set; }
    
    public bool IsCompleted { get; set; }
    public DateTime EndDate { get; set; }
    
}

public class ProjectUpdateDto
{
    public string Name { get; set; }
    public string Description { get; set; } 
    public bool IsCompleted { get; set; } 
    public DateTime EndDate { get; set; }
}

public class ProjectGetDto
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Description { get; set; }
    public DateTimeOffset CreateDate { get; set; }
    public bool IsCompleted { get; set; }
    public DateTimeOffset UpdateDate { get; set; }
    
    public DateTime EndDate { get; set; }
  
}
public class ProjectEntityConfiguration : IEntityTypeConfiguration<Project>
{
    public void Configure(EntityTypeBuilder<Project> builder)
    {
      builder.ToTable("Projects");
      builder.Property(p => p.CreateDate)
          .IsRequired();

      builder.Property(p => p.UpdateDate)
          .IsRequired();
    }
}
