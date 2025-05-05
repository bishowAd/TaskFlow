using System;
using System.Linq;
using LearningStarter.Common;
using LearningStarter.Data;
using LearningStarter.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore.Infrastructure;
namespace LearningStarter.Controllers;
[ApiController]
[Route("api/projects")]

public class ProjectsController : ControllerBase
{
    private readonly DataContext _dataContext;
    
    public ProjectsController(DataContext dataContext)
    {
        _dataContext = dataContext;
    }

    [HttpGet]
    public IActionResult GetAll()
    {
        var response = new Response();

        var data = _dataContext
            .Set<Project>()
            .Select(project => new ProjectGetDto
            {
                Id = project.Id,
                Name = project.Name,
                Description = project.Description,
                CreateDate = project.CreateDate,
                UpdateDate = project.UpdateDate,
                EndDate = project.EndDate,
                IsCompleted = project.IsCompleted,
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
            .Set<Project>()
            .Where(project => project.Id == id)
            .Select(project => new ProjectGetDto
        {
            Id = project.Id,
            Name = project.Name,
            Description = project.Description,
            CreateDate = project.CreateDate,
            UpdateDate = project.UpdateDate,
            EndDate = project.EndDate,
            IsCompleted = project.IsCompleted,
        })
            .FirstOrDefault();
        response.Data = data;
        return Ok(response);
    }

    [HttpPost]
    public IActionResult Create([FromBody] ProjectCreateDto createDto)
    {
        var response = new Response();

        if (string.IsNullOrEmpty(createDto.Name))
        {
            response.AddError("Name", "Name is required");
        }
        if (createDto.Description == null)
        {
            response.AddError("Description", "Description is required");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        
        var projectToCreate = new Project()
        {
            Name = createDto.Name,
            Description = createDto.Description,
            CreateDate = DateTimeOffset.Now,
            UpdateDate = DateTimeOffset.Now,
            EndDate = createDto.EndDate,
            IsCompleted = createDto.IsCompleted
        };
        _dataContext.Set<Project>().Add(projectToCreate);
        _dataContext.SaveChanges();

        var projectToReturn = new ProjectGetDto
        {
            Id = projectToCreate.Id,
            Name = projectToCreate.Name,
            Description = projectToCreate.Description,
            CreateDate = projectToCreate.CreateDate,
            UpdateDate = projectToCreate.UpdateDate,
            EndDate = projectToCreate.EndDate,
            IsCompleted = projectToCreate.IsCompleted,
        };
        response.Data = projectToReturn;
        return Created("", response);
    }

    [HttpPut("{id}")]
    public IActionResult Update(int id, [FromBody] ProjectUpdateDto updateDto)
    {
        var response = new Response();
        
        if (string.IsNullOrEmpty(updateDto.Name))
        {
            response.AddError("Name", "Name is required");
        }
        if (updateDto.Description == null)
        {
            response.AddError("Description", "Description is required");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        
        var projectToUpdate = _dataContext.Set<Project>()
            .FirstOrDefault(project => project.Id == id);
        
        if (projectToUpdate == null)
        {
            response.AddError("id", $"Project {id} not found");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        
        projectToUpdate.Name = updateDto.Name;
        projectToUpdate.Description = updateDto.Description;
        projectToUpdate.UpdateDate = DateTimeOffset.Now;
        projectToUpdate.EndDate = updateDto.EndDate;
        projectToUpdate.IsCompleted = updateDto.IsCompleted;
        _dataContext.SaveChanges();

        var projectToReturn = new ProjectGetDto
        {
            Id = projectToUpdate.Id,
            Name = projectToUpdate.Name,
            Description = projectToUpdate.Description,
            CreateDate = projectToUpdate.CreateDate,
            UpdateDate = projectToUpdate.UpdateDate,
            EndDate = projectToUpdate.EndDate,
            IsCompleted = projectToUpdate.IsCompleted,
        };
        response.Data = projectToReturn;
        return Ok(response);
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var response = new Response();
        var projectToDelete = _dataContext.Set<Project>()
            .FirstOrDefault(project => project.Id == id);

        if (projectToDelete == null)
        {
            response.AddError("id", $"Project {id} not found");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        _dataContext.Set<Project>().Remove(projectToDelete);
        _dataContext.SaveChanges();
        response.Data = true;
        return Ok(response);
    }
}