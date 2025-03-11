using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace LearningStarter.Entities;

public class TimeEntry
{
    public int Id { get; set; }
    public int TaskId { get; set; }
    public int UserId { get; set; }
    public DateTimeOffset StartDate { get; set; } 
    public DateTimeOffset EndDate { get; set; } 
}

public class TimeEntryGetDto
{
    public int Id { get; set; }
    public int TaskId { get; set; }
    public int UserId { get; set; }
    public DateTimeOffset StartDate { get; set; } 
    public DateTimeOffset EndDate { get; set; }
}

public class TimeEntryCreateDto
{
    public int TaskId { get; set; }
    public int UserId { get; set; }
    public DateTimeOffset StartDate { get; set; } 
    public DateTimeOffset EndDate { get; set; }
}

public class TimeEntryUpdateDto
{
    public int TaskId { get; set; }
    public int UserId { get; set; }
    public DateTimeOffset StartDate { get; set; }
    public DateTimeOffset EndDate { get; set; }
}

public class TimeEntryEntityTypeConfiguration : IEntityTypeConfiguration<TimeEntry>
{
    public void Configure(EntityTypeBuilder<TimeEntry> builder)
    {
        builder.ToTable("TimeEntry");
    }
}