using System;
using System.Linq;
using LearningStarter.Common;
using LearningStarter.Data;
using LearningStarter.Entities;
using Microsoft.AspNetCore.Mvc;

namespace LearningStarter.Controllers;
[ApiController]
[Route("api/Teams")]
public class TeamsController : ControllerBase
{
    private readonly DataContext _dataContext;
    public TeamsController(DataContext dataContext)
    {
        _dataContext = dataContext;
    }

    [HttpGet]
    public IActionResult GetAll()
    {
        var response = new Response();
        var data = _dataContext
            .Set <Team>()
            .Select(team => new TeamGetDto
            {
                Id = team.Id,
                Name = team.Name,
                ProjectId = team.ProjectId,
                CreatedDate = team.CreatedDate
            })
            .ToList();
        response.Data = data;
        return Ok(response);
    }

    [HttpPost]
    public IActionResult Create([FromBody] TeamCreateDto createDto)
    {
        var response = new Response();
        var teamToCreate = new Team()
        {
            Name = createDto.Name,
            ProjectId = createDto.ProjectId,
            CreatedDate = DateTimeOffset.UtcNow,
        };
        _dataContext.Set<Team>().Add(teamToCreate);
        _dataContext.SaveChanges();
        var teamToReturn = new TeamGetDto
        {
            Id = teamToCreate.Id,
            Name = teamToCreate.Name,
            ProjectId = teamToCreate.ProjectId,
            CreatedDate = teamToCreate.CreatedDate
        };
        response.Data = teamToReturn;
        return Created("", response);
    }

    [HttpPut("{id}")]
    public IActionResult Update([FromBody] TeamUpdateDto updateDto ,int id)
    {
        var response = new Response();
        var teamToUpdate = _dataContext.Set<Team>()
            .FirstOrDefault(team => team.Id == id);
        if (teamToUpdate == null)
        {
            response.AddError("id", "Team not found");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        teamToUpdate!.Name = updateDto.Name;
        teamToUpdate.ProjectId = updateDto.ProjectId;
        teamToUpdate.CreatedDate = updateDto.CreatedDate;
        _dataContext.SaveChanges();
        var teamToReturn = new TeamGetDto
        {
            Id = teamToUpdate.Id,
            Name = teamToUpdate.Name,
            ProjectId = teamToUpdate.ProjectId,
            CreatedDate = teamToUpdate.CreatedDate
        };
        response.Data = teamToReturn;
        return Ok(response);
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var response = new Response();
        var teamToDelete = _dataContext.Set<Team>()
            .FirstOrDefault(team => team.Id == id);
        if (teamToDelete == null)
        {
            response.AddError("id", "Team not found");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        _dataContext.Set<Team>().Remove(teamToDelete!);
        _dataContext.SaveChanges();
        response.Data = true;
        return Ok(response);
        
    }
}