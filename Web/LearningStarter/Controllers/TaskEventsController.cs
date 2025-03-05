using System;
using System.Linq;
using LearningStarter.Common;
using LearningStarter.Data;
using LearningStarter.Entities;
using Microsoft.AspNetCore.Mvc;

namespace LearningStarter.Controllers
{
    [ApiController]
    [Route("api/task-events")]
    public class TaskEventController : ControllerBase
    {
        private readonly DataContext _dataContext;

        public TaskEventController(DataContext dataContext)
        {
            _dataContext = dataContext;
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            var response = new Response();

            var data = _dataContext.Set<TaskEvent>()
                .Select(e => new TaskEventGetDto
                {
                    Id = e.Id,
                    TaskId = e.TaskId,
                    UserId = e.UserId,
                    EventDescription = e.EventDescription,
                    CreatedAt = e.CreatedAt
                })
                .ToList();

            response.Data = data;
            return Ok(response);
        }

        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var response = new Response();

            var taskEvent = _dataContext.Set<TaskEvent>()
                .Where(e => e.Id == id)
                .Select(e => new TaskEventGetDto
                {
                    Id = e.Id,
                    TaskId = e.TaskId,
                    UserId = e.UserId,
                    EventDescription = e.EventDescription,
                    CreatedAt = e.CreatedAt
                })
                .FirstOrDefault();

            if (taskEvent == null)
            {
                response.AddError("Id", "Task event not found.");
                return NotFound(response);
            }

            response.Data = taskEvent;
            return Ok(response);
        }

        [HttpPost]
        public IActionResult Create([FromBody] TaskEventCreateDto createDto)
        {
            var response = new Response();

            if (createDto.TaskId <= 0 || createDto.UserId <= 0)
            {
                response.AddError("Validation", "TaskId and UserId must be positive values.");
                return BadRequest(response);
            }

            if (string.IsNullOrEmpty(createDto.EventDescription))
            {
                response.AddError("Validation", "EventDescription is required.");
                return BadRequest(response);
            }

            var taskEvent = new TaskEvent
            {
                TaskId = createDto.TaskId,
                UserId = createDto.UserId,
                EventDescription = createDto.EventDescription,
                CreatedAt = DateTimeOffset.Now
            };

            _dataContext.Set<TaskEvent>().Add(taskEvent);
            _dataContext.SaveChanges();

            response.Data = new TaskEventGetDto
            {
                Id = taskEvent.Id,
                TaskId = taskEvent.TaskId,
                UserId = taskEvent.UserId,
                EventDescription = taskEvent.EventDescription,
                CreatedAt = taskEvent.CreatedAt
            };

            return Created("", response);
        }

        [HttpPut("{id}")]
        public IActionResult Update(int id, [FromBody] TaskEventUpdateDto updateDto)
        {
            var response = new Response();

            var taskEvent = _dataContext.Set<TaskEvent>().FirstOrDefault(e => e.Id == id);

            if (taskEvent == null)
            {
                response.AddError("Id", "Task event not found.");
                return NotFound(response);
            }

            if (updateDto.TaskId <= 0 || updateDto.UserId <= 0)
            {
                response.AddError("Validation", "TaskId and UserId must be positive values.");
                return BadRequest(response);
            }

            if (string.IsNullOrEmpty(updateDto.EventDescription))
            {
                response.AddError("Validation", "EventDescription is required.");
                return BadRequest(response);
            }

            taskEvent.TaskId = updateDto.TaskId;
            taskEvent.UserId = updateDto.UserId;
            taskEvent.EventDescription = updateDto.EventDescription;
            
            _dataContext.SaveChanges();

            response.Data = new TaskEventGetDto
            {
                Id = taskEvent.Id,
                TaskId = taskEvent.TaskId,
                UserId = taskEvent.UserId,
                EventDescription = taskEvent.EventDescription,
                CreatedAt = taskEvent.CreatedAt
            };

            return Ok(response);
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var response = new Response();

            var taskEvent = _dataContext.Set<TaskEvent>().FirstOrDefault(e => e.Id == id);

            if (taskEvent == null)
            {
                response.AddError("Id", "Task event not found.");
                return NotFound(response);
            }

            _dataContext.Set<TaskEvent>().Remove(taskEvent);
            _dataContext.SaveChanges();

            response.Data = true;
            return Ok(response);
        }
    }
}
