using System.Linq;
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
            .FirstOrDefault(task => task.Id == id);
        response.Data = data;
        return Ok(response);
    }

    [HttpPost]
    public IActionResult Create([FromBody] TaskCreateDto createDto)
    {
        var response = new Response();

        if (string.IsNullOrEmpty(createDto.Title))
        {
            response.AddError("Title", "Title is required");
        }
        if (createDto.Description == null)
        {
            response.AddError("Description", "Description is required");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        
        var taskToCreate = new Taskes()
        {
            Title = createDto.Title,
            Description = createDto.Description,
            ProjectId = createDto.ProjectId,
            AssignedToUserId = createDto.AssignedToUserId,
            SprintId = createDto.SprintId,
            StatusId = createDto.StatusId,
            DueDate = createDto.DueDate,
            
        };
        _dataContext.Set<Taskes>().Add(taskToCreate);
        _dataContext.SaveChanges();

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
        
        if (string.IsNullOrEmpty(updateDto.Title))
        {
            response.AddError("Title", "Title is required");
        }
        if (updateDto.Description == null)
        {
            response.AddError("Description", "Description is required");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        
        var taskToUpdate = _dataContext.Set<Taskes>()
            .FirstOrDefault(task => task.Id == id);
        
        if (taskToUpdate == null)
        {
            response.AddError("id", $"Project {id} not found");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        
        taskToUpdate.Title = updateDto.Title;
        taskToUpdate.Description = updateDto.Description;
        taskToUpdate.DueDate = updateDto.DueDate;
        _dataContext.SaveChanges();

        var taskToReturn = new TaskGetDto
        {
            Id = taskToUpdate.Id,
            Title = taskToUpdate.Title,
            Description = taskToUpdate.Description,
            DueDate = taskToUpdate.DueDate,
        };
        response.Data = taskToReturn;
        return Ok(response);
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var response = new Response();
        var taskToDelete = _dataContext.Set<Taskes>()
            .FirstOrDefault(task => task.Id == id);

        if (taskToDelete == null)
        {
            response.AddError("id", $"Project {id} not found");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        _dataContext.Set<Taskes>().Remove(taskToDelete);
        _dataContext.SaveChanges();
        response.Data = true;
        return Ok(response);
    }
}