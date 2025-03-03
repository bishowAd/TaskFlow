using System;

namespace LearningStarter.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

public class TaskStatuses
{
    public int Id { get; set; }
    public string Name { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
    
    // public Project Project { get; set; } //Taking this from sudhakarar.
}

public class TaskStatusesGetDto
{
    public int Id { get; set; }
    public string Name { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
}

public class TaskStatusesCreateDto
{
    public string Name { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
}

public class TaskStatusesUpdateDto
{
    public string Name { get; set; }
}


public class TaskStatusesEntityTypeConfiguration : IEntityTypeConfiguration<TaskStatuses>
{
    public void Configure(EntityTypeBuilder<TaskStatuses> builder)
    {
        builder.ToTable("TaskStatuses");
    }
}