using System;
using System.Linq;
using LearningStarter.Common;
using LearningStarter.Data;
using Microsoft.AspNetCore.Mvc;
namespace LearningStarter.Controllers;
using LearningStarter.Entities;
using static Common.Response;
[Route("api/taskstatuses")]
[ApiController]
public class TaskStatusesController : ControllerBase
{
    private readonly DataContext _dataContext;
    
    public TaskStatusesController(DataContext dataContext)
    {
        _dataContext = dataContext;
    }

    [HttpGet]
    public IActionResult Index()
    {
        var response = new Response();
        var data  = _dataContext
            .Set<TaskStatuses>()
            .Select(taskStatuses => new TaskStatusesGetDto()
            {
                Id=taskStatuses.Id,
                Name=taskStatuses.Name,
                CreatedDate =taskStatuses.CreatedDate,
            })
            .ToList();
        response.Data = data;
        return Ok(response);
    }

    [HttpGet("{id}")]
    public IActionResult GetById(int id)
    {
        var response = new Response();
        var data  = _dataContext
            .Set<TaskStatuses>()
            .Select(taskStatuses => new TaskStatusesGetDto()
            {
                Id=taskStatuses.Id,
                Name=taskStatuses.Name,
                CreatedDate =taskStatuses.CreatedDate,
            })
            .FirstOrDefault(x => x.Id == id);
        response.Data = data;
        return Ok(response);
    }

    [HttpPost]
    public IActionResult Create([FromBody] TaskStatusesCreateDto createDto)
    {
        var response = new Response();
        if (string.IsNullOrEmpty(createDto.Name))
        {
            response.AddError(nameof(createDto.Name), "Name is required");
        }
        
        var taskStatusesToCreate = new TaskStatuses()
        {
            Name = createDto.Name,
            CreatedDate = DateTimeOffset.UtcNow,
        };
        
        _dataContext.Set<TaskStatuses>().Add(taskStatusesToCreate);
        _dataContext.SaveChanges();

        var taskStatusesToReturn = new TaskStatusesGetDto()
        {
            Id = taskStatusesToCreate.Id,
            Name = taskStatusesToCreate.Name,
            CreatedDate = taskStatusesToCreate.CreatedDate,
        };
        response.Data = taskStatusesToReturn;
        return Created("",response);
    }

    [HttpPut("{id}")]
    public IActionResult Update([FromBody] TaskStatusesUpdateDto updateDto, int id)
    {
        var response = new Response();
        var taskStatusesToUpdate = _dataContext.Set<TaskStatuses>()
            .FirstOrDefault(s => s.Id == id);
        if (taskStatusesToUpdate == null)
        {
            response.AddError("id","TaskStatus not found");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        taskStatusesToUpdate.Name = updateDto.Name;
        
        
        _dataContext.SaveChanges();
        var taskStatusesToReturn = new TaskStatusesGetDto
        {
            Id = taskStatusesToUpdate.Id,
            Name = taskStatusesToUpdate.Name,
            CreatedDate = taskStatusesToUpdate.CreatedDate,
        };
       
        response.Data  = taskStatusesToReturn;
        return Ok(response);
        
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var response = new Response();
        
        var taskStatusesToDelete = _dataContext.Set<TaskStatuses>()
            .FirstOrDefault(s => s.Id == id);
        if (taskStatusesToDelete == null)
        {
            response.AddError("id","Sprint not found");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        _dataContext.Set<TaskStatuses>().Remove(taskStatusesToDelete);
        _dataContext.SaveChanges();
        response.Data = true;
        return Ok(response);
    }
}