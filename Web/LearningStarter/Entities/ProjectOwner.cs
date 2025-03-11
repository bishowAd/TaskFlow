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
    public int Id { get; set; }
    public int Name {get; set;}
    public string Description {get; set;}
    public DateTimeOffset CreateDate { get; set; }
}

public class ProjectOwnerEntityConfiguration : IEntityTypeConfiguration<ProjectOwner>
{
    public void Configure(EntityTypeBuilder<ProjectOwner> builder)
    {
        builder.ToTable("ProjectOwner");

        builder.HasOne(x => x.User)
            .WithMany(x => x.Projects);
      builder.HasOne(x => x.Project)
          .WithMany();

    }
}