using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace LearningStarter.Entities
{
    public class SprintBoard
    {
        public int Id { get; set; }
        public string Name { get; set; } 
        public int SprintId { get; set; }
        public int TeamId { get; set; }
        public DateTimeOffset CreatedAt { get; set; } 
    }

    public class SprintBoardGetDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public int SprintId { get; set; }
        public int TeamId { get; set; }
        public DateTimeOffset CreatedAt { get; set; }
    }

    public class SprintBoardCreateDto
    {
        public string Name { get; set; }
        public int SprintId { get; set; }
        public int TeamId { get; set; }
    }

    public class SprintBoardUpdateDto
    {
        public string Name { get; set; }
        public int SprintId { get; set; }
        public int TeamId { get; set; }
    }
    public class SprintBoardEntityTypeConfiguration : IEntityTypeConfiguration<SprintBoard>
    {
        public void Configure(EntityTypeBuilder<SprintBoard> builder)
        {
            builder.ToTable("SprintBoards");

            builder.HasKey(e => e.Id);

            builder.Property(e => e.Name)
                .IsRequired()
                .HasMaxLength(200);

            builder.Property(e => e.CreatedAt)
                .HasDefaultValueSql("CURRENT_TIMESTAMP");
        }
    }
}