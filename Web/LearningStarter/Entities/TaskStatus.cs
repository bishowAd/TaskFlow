using System;

namespace LearningStarter.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

public class TaskStatus
{
    public int Id { get; set; }
    public string Name { get; set; }
    public DateTimeOffset CreatedDate { get; set; }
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


public class TaskStatusesEntityTypeConfiguration : IEntityTypeConfiguration<TaskStatus>
{
    public void Configure(EntityTypeBuilder<TaskStatus> builder)
    {
        builder.ToTable("TaskStatuses");
    }
}