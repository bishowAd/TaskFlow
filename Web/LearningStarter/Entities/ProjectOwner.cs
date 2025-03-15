using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace LearningStarter.Entities;

public class ProjectOwner
{
    public int Id { get; set; }
    
    public int ProjectId { get; set; }
    public Project Project { get; set; }
    
    public int UserId { get; set; }
    public User User { get; set; }
}

public class ProjectOwnerGetDto
{
    public int ProjectId { get; set; }
    public int UserId { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
}

public class ProjectOwnerCreateDto
{
    public int ProjectId { get; set; }
    public int UserId { get; set; }
}

    
public class ProjectOwnerUpdateDto
{
    public int ProjectId { get; set; }
    public int UserId { get; set; }
}

public class ProjectOwnerEntityTypeConfiguration : IEntityTypeConfiguration<ProjectOwner>
{
    public void Configure(EntityTypeBuilder<ProjectOwner> builder)
    {
        builder.ToTable("ProjectOwners");

        builder.HasKey(e => new { e.ProjectId, e.UserId });
    }
}
