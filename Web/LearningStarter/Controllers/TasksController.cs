using System.Linq;
using System.Threading.Tasks;
using LearningStarter.Common;
using LearningStarter.Data;
using LearningStarter.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore.Infrastructure;
using static System.DateTimeOffset;

namespace LearningStarter.Controllers;
[ApiController]
[Route("api/tasks")]

public class TasksController : ControllerBase
{
    private readonly DataContext _dataContext;
    
    public TasksController(DataContext dataContext)
    {
        _dataContext = dataContext;
    }

    [HttpGet]
    public IActionResult GetAll()
    {
        var response = new Response();

        var data = _dataContext
            .Set<Taskes>()
            .Select(task => new TaskGetDto
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                ProjectId = task.ProjectId,
                AssignedToUserId = task.AssignedToUserId,
                SprintId = task.SprintId,
                StatusId = task.StatusId,
                DueDate = task.DueDate,
                CreatedDate = UtcNow,
                UpdatedDate = UtcNow
            })
            .ToList();

        response.Data = data;
        return Ok(response);
    }

    [HttpGet("{id}")]
    public IActionResult GetById(int id)
    {
        var response = new Response();
        
        var task = _dataContext.Set<Taskes>().FirstOrDefault(t => t.Id == id);

        if (task == null)
        {
            response.AddError("id", "Task not found");
            return NotFound(response);
        }

        var data = new TaskGetDto
        {
            Id = task.Id,
            Title = task.Title,
            Description = task.Description,
            ProjectId = task.ProjectId,
            AssignedToUserId = task.AssignedToUserId,
            SprintId = task.SprintId,
            StatusId = task.StatusId,
            DueDate = task.DueDate,
            CreatedDate = UtcNow,
            UpdatedDate = UtcNow
        };

        response.Data = data;
        return Ok(response);
    }
    
    [HttpGet("assigned-to/{userId}")]
    public IActionResult GetTasksAssignedToUser(int userId)
    {
        var response = new Response();

        var data = _dataContext.Set<Taskes>()
            .Where(task => task.AssignedToUserId == userId)
            .Select(task => new TaskGetDto
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                ProjectId = task.ProjectId,
                AssignedToUserId = task.AssignedToUserId,
                SprintId = task.SprintId,
                StatusId = task.StatusId,
                DueDate = task.DueDate,
                CreatedDate = task.CreatedDate,
                UpdatedDate = task.UpdatedDate
            })
            .ToList();

        response.Data = data;
        return Ok(response);
    }


    [HttpPost]
    public async Task<IActionResult> Create([FromBody] TaskCreateDto createDto)
    {
        var response = new Response();

        if (string.IsNullOrWhiteSpace(createDto.Title))
        {
            response.AddError("Title", "Title is required.");
        }
        if (string.IsNullOrWhiteSpace(createDto.Description))
        {
            response.AddError("Description", "Description is required.");
        }
        if (createDto.ProjectId <= 0 || !_dataContext.Set<Project>().Any(p => p.Id == createDto.ProjectId))
        {
            response.AddError("ProjectId", "Project not found.");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        
        var taskToCreate = new Taskes
        {
            Title = createDto.Title,
            Description = createDto.Description,
            ProjectId = createDto.ProjectId,
            AssignedToUserId = createDto.AssignedToUserId,
            SprintId = createDto.SprintId,
            StatusId = createDto.StatusId,
            DueDate = createDto.DueDate
        };

        _dataContext.Set<Taskes>().Add(taskToCreate);
        await _dataContext.SaveChangesAsync();

        var taskToReturn = new TaskGetDto
        {
            Id = taskToCreate.Id,
            Title = taskToCreate.Title,
            Description = taskToCreate.Description,
            ProjectId = taskToCreate.ProjectId,
            AssignedToUserId = taskToCreate.AssignedToUserId,
            SprintId = taskToCreate.SprintId,
            StatusId = taskToCreate.StatusId,
            DueDate = taskToCreate.DueDate,
            CreatedDate = UtcNow,
            UpdatedDate = UtcNow
        };

        response.Data = taskToReturn;
        return Created("", response);
    }

    [HttpPut("{id}")]
    public IActionResult Update(int id, [FromBody] TaskUpdateDto updateDto)
    {
        var response = new Response();
        
        if (string.IsNullOrWhiteSpace(updateDto.Title))
        {
            response.AddError("Title", "Title is required.");
        }
        if (string.IsNullOrWhiteSpace(updateDto.Description))
        {
            response.AddError("Description", "Description is required.");
        }

        var taskToUpdate = _dataContext.Set<Taskes>().FirstOrDefault(task => task.Id == id);
        
        if (taskToUpdate == null)
        {
            response.AddError("id", "Task not found.");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        
        taskToUpdate.Title = updateDto.Title;
        taskToUpdate.Description = updateDto.Description;
        taskToUpdate.DueDate = updateDto.DueDate;
        taskToUpdate.ProjectId = updateDto.ProjectId;
        taskToUpdate.AssignedToUserId = updateDto.AssignedToUserId;
        taskToUpdate.SprintId = updateDto.SprintId;
        taskToUpdate.StatusId = updateDto.StatusId;
        _dataContext.SaveChanges();

        var taskToReturn = new TaskGetDto
        {
            Id = taskToUpdate.Id,
            Title = taskToUpdate.Title,
            Description = taskToUpdate.Description,
            DueDate = taskToUpdate.DueDate,
            ProjectId = taskToUpdate.ProjectId,
            AssignedToUserId = taskToUpdate.AssignedToUserId,
            SprintId = taskToUpdate.SprintId,
            StatusId = taskToUpdate.StatusId,
        };

        response.Data = taskToReturn;
        return Ok(response);
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var response = new Response();
        var taskToDelete = _dataContext.Set<Taskes>().FirstOrDefault(task => task.Id == id);

        if (taskToDelete == null)
        {
            response.AddError("id", "Task not found.");
            return NotFound(response);
        }

        _dataContext.Set<Taskes>().Remove(taskToDelete);
        _dataContext.SaveChanges();

        response.Data = true;
        return Ok(response);
    }
}
