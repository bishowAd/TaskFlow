using System;
using System.Linq;
using LearningStarter.Common;
using LearningStarter.Data;
using LearningStarter.Entities;
using Microsoft.AspNetCore.Mvc;

namespace LearningStarter.Controllers
{
    [ApiController]
    [Route("api/sprint-boards")]
    public class SprintBoardController : ControllerBase
    {
        private readonly DataContext _dataContext;

        public SprintBoardController(DataContext dataContext)
        {
            _dataContext = dataContext;
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            var response = new Response();

            var data = _dataContext.Set<SprintBoard>()
                .Select(e => new SprintBoardGetDto
                {
                    Id = e.Id,
                    Name = e.Name,
                    SprintId = e.SprintId,
                    TeamId = e.TeamId,
                    CreatedAt = e.CreatedAt
                })
                .ToList();

            response.Data = data;
            return Ok(response);
        }

        [HttpPost]
        public IActionResult Create([FromBody] SprintBoardCreateDto createDto)
        {
            var response = new Response();

            if (string.IsNullOrWhiteSpace(createDto.Name))
            {
                response.AddError("Validation", "Name is required.");
            }
            if (createDto.SprintId <= 0)
            {
                response.AddError("Validation", "SprintId must be a positive number.");
            }
            if (createDto.TeamId <= 0)
            {
                response.AddError("Validation", "TeamId must be a positive number.");
            }
            if (response.HasErrors)
            {
                return BadRequest(response);
            }

            var sprintBoard = new SprintBoard
            {
                Name = createDto.Name,
                SprintId = createDto.SprintId,
                TeamId = createDto.TeamId,
                CreatedAt = DateTimeOffset.Now
            };

            _dataContext.Set<SprintBoard>().Add(sprintBoard);
            _dataContext.SaveChanges();

            response.Data = new SprintBoardGetDto
            {
                Id = sprintBoard.Id,
                Name = sprintBoard.Name,
                SprintId = sprintBoard.SprintId,
                TeamId = sprintBoard.TeamId,
                CreatedAt = sprintBoard.CreatedAt
            };

            return Created("", response);
        }

        [HttpPut("{id}")]
        public IActionResult Update(int id, [FromBody] SprintBoardUpdateDto updateDto)
        {
            var response = new Response();
            var sprintBoard = _dataContext.Set<SprintBoard>().FirstOrDefault(e => e.Id == id);

            if (sprintBoard == null)
            {
                response.AddError("NotFound", "SprintBoard not found.");
                return NotFound(response);
            }
            if (string.IsNullOrWhiteSpace(updateDto.Name))
            {
                response.AddError("Validation", "Name is required.");
            }
            if (updateDto.SprintId <= 0)
            {
                response.AddError("Validation", "SprintId must be a positive number.");
            }
            if (updateDto.TeamId <= 0)
            {
                response.AddError("Validation", "TeamId must be a positive number.");
            }
            if (response.HasErrors)
            {
                return BadRequest(response);
            }

            sprintBoard.Name = updateDto.Name;
            sprintBoard.SprintId = updateDto.SprintId;
            sprintBoard.TeamId = updateDto.TeamId;
            
            _dataContext.SaveChanges();

            response.Data = new SprintBoardGetDto
            {
                Id = sprintBoard.Id,
                Name = sprintBoard.Name,
                SprintId = sprintBoard.SprintId,
                TeamId = sprintBoard.TeamId,
                CreatedAt = sprintBoard.CreatedAt
            };

            return Ok(response);
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var response = new Response();
            var sprintBoard = _dataContext.Set<SprintBoard>().FirstOrDefault(e => e.Id == id);

            if (sprintBoard == null)
            {
                response.AddError("NotFound", "SprintBoard not found.");
                return NotFound(response);
            }

            _dataContext.Set<SprintBoard>().Remove(sprintBoard);
            _dataContext.SaveChanges();

            response.Data = true;
            return Ok(response);
        }
    }
}
