using System;

namespace LearningStarter.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

public class Sprints
{
    public int Id { get; set; }
    public string Name { get; set; }
    public int ProjectId { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
    
   // public Project Project { get; set; } //Taking this from sudhakarar.
}

public class SprintsGetDto
{
    public int Id { get; set; }
    public string Name { get; set; }
    public int ProjectId { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
}

public class SprintsCreateDto
{
    public string Name { get; set; }
    public int ProjectId { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
}

public class SprintsUpdateDto
{
    public string Name { get; set; }
    public int ProjectId { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
}


public class SprintEntityTypeConfiguration : IEntityTypeConfiguration<Sprints>
{
    public void Configure(EntityTypeBuilder<Sprints> builder)
    {
        builder.ToTable("Sprints");
    }
}

