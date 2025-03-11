using System;
using System.Linq;
using LearningStarter.Common;
using LearningStarter.Data;
using LearningStarter.Entities;
using Microsoft.AspNetCore.Mvc;

namespace LearningStarter.Controllers;
[ApiController]
[Route("api/TimeEntries")]

public class TimeEntriesController : ControllerBase
{
    private readonly DataContext _dataContext;
    public TimeEntriesController(DataContext dataContext)
    {
        _dataContext = dataContext;
    }
    [HttpGet]
    public IActionResult GetAll()
    {
        var response = new Response();
        var data = _dataContext
            .Set <TimeEntry>()
            .Select(timeEntry => new TimeEntry
            {
                Id = timeEntry.Id,
                TaskId = timeEntry.TaskId,
                UserId = timeEntry.UserId,
                StartDate = timeEntry.StartDate,
                EndDate = timeEntry.EndDate,
            })
            .ToList();
        response.Data = data;
        return Ok(response);
    }

    [HttpPost]
    public IActionResult Create([FromBody] TimeEntryCreateDto createDto)
    {
        var response = new Response();
        var timeEntryToCreate = new TimeEntry()
        {
            TaskId = createDto.TaskId,
            UserId = createDto.UserId,
            StartDate = DateTimeOffset.UtcNow,
            EndDate = DateTimeOffset.UtcNow,
        };
        _dataContext.Set<TimeEntry>().Add(timeEntryToCreate);
        _dataContext.SaveChanges();
        var timeEntryToReturn = new TimeEntryGetDto
        {
            Id = timeEntryToCreate.Id,
            TaskId = timeEntryToCreate.TaskId,
            UserId = timeEntryToCreate.UserId,
            StartDate =timeEntryToCreate.StartDate,
            EndDate = timeEntryToCreate.EndDate,
        };
        response.Data = timeEntryToReturn;
        return Created("", response);
    }

    [HttpPut("{id}")]
    public IActionResult Update([FromBody] TimeEntryUpdateDto updateDto ,int id)
    {
        var response = new Response();
        var timeEntryToUpdate = _dataContext.Set<TimeEntry>()
            .FirstOrDefault(timeEntry => timeEntry.Id == id);
        if (timeEntryToUpdate == null)
        {
            response.AddError("id", "TimeEntry not found");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        timeEntryToUpdate!.TaskId= updateDto.TaskId;
        timeEntryToUpdate.UserId= updateDto.UserId;
        timeEntryToUpdate.StartDate = updateDto.StartDate;
        timeEntryToUpdate.EndDate = updateDto.EndDate;
        _dataContext.SaveChanges();
        var timeEntryToReturn = new TimeEntryGetDto
        {
            Id = timeEntryToUpdate.Id,
            TaskId = timeEntryToUpdate.TaskId,
            UserId = timeEntryToUpdate.UserId,
            StartDate =timeEntryToUpdate.StartDate,
            EndDate = timeEntryToUpdate.EndDate,
        };
        response.Data = timeEntryToReturn;
        return Ok(response);
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var response = new Response();
        var timeEntryToDelete = _dataContext.Set<TimeEntry>()
            .FirstOrDefault(timeEntry => timeEntry.Id == id);
        if (timeEntryToDelete == null)
        {
            response.AddError("id", "TimeEntry not found");
        }

        if (response.HasErrors)
        {
            return BadRequest(response);
        }
        _dataContext.Set<TimeEntry>().Remove(timeEntryToDelete!);
        _dataContext.SaveChanges();
        response.Data = true;
        return Ok(response);
        
    }
}