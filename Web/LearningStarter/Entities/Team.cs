using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace LearningStarter.Entities;

public class Team
{
    public int Id { get; set; }
    public string Name { get; set; }
    public int ProjectId { get; set; }
    public DateTimeOffset CreatedDate { get; set; } 
}
// public Project Project { get; set; } //Taking this from sudhakarar.
public class TeamGetDto
{
    public int Id { get; set; }
    public string Name { get; set; }
    public int ProjectId { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
}
public class TeamCreateDto
{
    public string Name { get; set; }
    public int ProjectId { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
}
public class TeamUpdateDto
{
    public string Name { get; set; }
    public int ProjectId { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
}


public class TeamEntityTypeConfiguration : IEntityTypeConfiguration<Team>
{
    public void Configure(EntityTypeBuilder<Team> builder)
    {
        builder.ToTable("Team");
    }
}