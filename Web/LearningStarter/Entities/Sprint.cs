using System;
using System.Collections.Generic;

namespace LearningStarter.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

public class Sprint
{
    public int Id { get; set; }
    public string Name { get; set; }
    public int ProjectId { get; set; }
    public string Description { get; set; }
    public bool IsCompleted { get; set; }
    
    public Project Project { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
    
    public IEnumerable<Taskes> Tasks { get; set; }
}

public class SprintsGetDto
{
    public int Id { get; set; }
    public string Name { get; set; }
    public int ProjectId { get; set; }
    public string Description { get; set; }
    public bool IsCompleted { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
}

public class SprintsCreateDto
{
    public string Name { get; set; }
    public int ProjectId { get; set; }
    public string Description { get; set; }
    public bool IsCompleted { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
}

public class SprintsUpdateDto
{
    public string Name { get; set; }
    public int ProjectId { get; set; }
    public string Description { get; set; }
    public bool IsCompleted { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
}


public class SprintEntityTypeConfiguration : IEntityTypeConfiguration<Sprint>
{
    public void Configure(EntityTypeBuilder<Sprint> builder)
    {
        builder.ToTable("Sprints");
    }
}

