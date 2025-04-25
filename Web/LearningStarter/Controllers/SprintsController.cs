using System;
using System.Linq;
using LearningStarter.Common;
using LearningStarter.Data;
using Microsoft.AspNetCore.Mvc;
namespace LearningStarter.Controllers;
using LearningStarter.Entities;
using static Common.Response;

[Route("api/sprints")]
[ApiController]
public class   SprintsController : ControllerBase
{
    private readonly DataContext _dataContext;
    
    public SprintsController(DataContext dataContext)
    {
        _dataContext = dataContext;
    }

    [HttpGet]
    public IActionResult Index()
    {
        var response = new Response();
        var data  = _dataContext
            .Set<Sprint>()
            .Select(Sprints => new SprintsGetDto
            {
                Id=Sprints.Id,
                Name=Sprints.Name,
                ProjectId=Sprints.ProjectId,
                Description= Sprints.Description,
                IsCompleted = Sprints.IsCompleted,
                StartDate=Sprints.StartDate,
                EndDate=Sprints.EndDate,
                CreatedDate =Sprints.CreatedDate,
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
            .Set<Sprint>()
            .Select(Sprints => new SprintsGetDto
            {
                Id=Sprints.Id,
                Name=Sprints.Name,
                ProjectId=Sprints.ProjectId,
                Description= Sprints.Description,
                IsCompleted = Sprints.IsCompleted,
                StartDate=Sprints.StartDate,
                EndDate=Sprints.EndDate,
                CreatedDate =Sprints.CreatedDate,
            })
            .FirstOrDefault(x => x.Id == id);
        response.Data = data;
        return Ok(response);
    }

    [HttpPost]
    public IActionResult Create([FromBody] SprintsCreateDto createDto)
    {
        var response = new Response();
        if (string.IsNullOrEmpty(createDto.Name))
        {
            response.AddError(nameof(createDto.Name), "Name is required");
        }
        //todo: check if project exist or not in Project table
        
        var sprintsToCreate = new Sprint
        {
            Name = createDto.Name,
            ProjectId = createDto.ProjectId,
            Description= createDto.Description,
            IsCompleted = createDto.IsCompleted,
            StartDate = createDto.StartDate,
            EndDate = createDto.EndDate,
            CreatedDate = DateTimeOffset.UtcNow,
        };
        
        _dataContext.Set<Sprint>().Add(sprintsToCreate);
        _dataContext.SaveChanges();

        var sprintToReturn = new SprintsGetDto
        {
            Id = sprintsToCreate.Id,
            Name = sprintsToCreate.Name,
            ProjectId = sprintsToCreate.ProjectId,
            Description= sprintsToCreate.Description,
            IsCompleted = sprintsToCreate.IsCompleted,
            StartDate = sprintsToCreate.StartDate,
            EndDate = sprintsToCreate.EndDate,
            CreatedDate = sprintsToCreate.CreatedDate,
        };
        response.Data = sprintToReturn;
        return Created("",response);
    }

    [HttpPut("{id}")]
    public IActionResult Update([FromBody] SprintsUpdateDto updateDto, int id)
    {
        var response = new Response();
        var sprintsToUpdate = _dataContext.Set<Sprint>()
            .FirstOrDefault(s => s.Id == id);
        if (sprintsToUpdate == null)
        {
            response.AddError("id","Sprint not found");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        sprintsToUpdate.Name = updateDto.Name;
        sprintsToUpdate.ProjectId = updateDto.ProjectId;
        sprintsToUpdate.Description = updateDto.Description;
        sprintsToUpdate.IsCompleted = updateDto.IsCompleted;
        sprintsToUpdate.StartDate = updateDto.StartDate;
        sprintsToUpdate.EndDate = updateDto.EndDate;
        sprintsToUpdate.CreatedDate = updateDto.CreatedDate;
        
        _dataContext.SaveChanges();
        var sprintsToReturn = new SprintsGetDto
        {
            Id = sprintsToUpdate.Id,
            Name = sprintsToUpdate.Name,
            ProjectId = sprintsToUpdate.ProjectId,
            Description = sprintsToUpdate.Description,
            IsCompleted = sprintsToUpdate.IsCompleted,
            StartDate = sprintsToUpdate.StartDate,
            EndDate = sprintsToUpdate.EndDate,
            CreatedDate = sprintsToUpdate.CreatedDate,
        };
       
        response.Data  = sprintsToReturn;
        return Ok(response);
        
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var response = new Response();
        
        var sprintsToDelete = _dataContext.Set<Sprint>()
            .FirstOrDefault(s => s.Id == id);
        if (sprintsToDelete == null)
        {
            response.AddError("id","Sprint not found");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        _dataContext.Set<Sprint>().Remove(sprintsToDelete);
        _dataContext.SaveChanges();
        response.Data = true;
        return Ok(response);
    }
}