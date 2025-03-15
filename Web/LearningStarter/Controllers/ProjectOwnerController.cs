using System;
using System.Linq;
using LearningStarter.Common;
using LearningStarter.Data;
using LearningStarter.Entities;
using Microsoft.AspNetCore.Mvc;

namespace LearningStarter.Controllers
{
    [ApiController]
    [Route("api/project-owners")]
    public class ProjectOwnerController : ControllerBase
    {
        private readonly DataContext _dataContext;

        public ProjectOwnerController(DataContext dataContext)
        {
            _dataContext = dataContext;
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            var response = new Response();

            var data = _dataContext.Set<ProjectOwner>()
                .Select(e => new ProjectOwnerGetDto
                {
                    ProjectId = e.ProjectId,
                    UserId = e.UserId,
                })
                .ToList();

            response.Data = data;
            return Ok(response);
        }

        [HttpPost]
        public IActionResult Create([FromBody] ProjectOwnerCreateDto createDto)
        {
            var response = new Response();

            if (createDto.ProjectId <= 0)
            {
                response.AddError("ProjectId", "ProjectId must be a positive number.");
            }

            if (createDto.UserId <= 0)
            {
                response.AddError("UserId", "UserId must be a positive number.");
            }

            var projectExists = _dataContext.Set<ProjectOwner>().Any(p => p.ProjectId == createDto.ProjectId);
            if (!projectExists)
            {
                response.AddError("ProjectId", "The specified ProjectId does not exist.");
            }

            var ownerExists = _dataContext.Set<User>().Any(u => u.Id == createDto.UserId);
            if (!ownerExists)
            {
                response.AddError("UserId", "The specified UserId does not exist.");
            }

            var projectOwnerExists = _dataContext.Set<ProjectOwner>()
                .Any(e => e.ProjectId == createDto.ProjectId && e.UserId == createDto.UserId);

            if (projectOwnerExists)
            {
                response.AddError("Validation", "This user has already created the project.");
            }

            if (response.HasErrors)
            {
                return BadRequest(response);
            }

            var projectOwner = new ProjectOwner
            {
                ProjectId = createDto.ProjectId,
                UserId = createDto.UserId,
            };

            _dataContext.Set<ProjectOwner>().Add(projectOwner);
            _dataContext.SaveChanges();

            response.Data = new ProjectOwnerGetDto
            {
                ProjectId = projectOwner.ProjectId,
                UserId = projectOwner.UserId,
            };

            return Created("", response);
        }

        [HttpPut("{projectId}/{userId}")]
        public IActionResult Update([FromBody] ProjectOwnerUpdateDto updateDto, int projectId, int userId)
        {
            var response = new Response();

            var projectOwner = _dataContext.Set<ProjectOwner>()
                .FirstOrDefault(e => e.ProjectId == projectId && e.UserId == userId);

            if (projectOwner == null)
            {
                response.AddError("NotFound", "The specified ProjectUser relationship does not exist.");
                return NotFound(response);
            }

            // Validate new ProjectId and UserId
            if (updateDto.ProjectId <= 0)
            {
                response.AddError("ProjectId", "ProjectId must be a positive number.");
            }

            if (updateDto.UserId <= 0)
            {
                response.AddError("UserId", "UserId must be a positive number.");
            }

            var projectExists = _dataContext.Set<ProjectOwner>().Any(p => p.ProjectId == updateDto.ProjectId);
            if (!projectExists)
            {
                response.AddError("NewProjectId", "The specified NewProjectId does not exist.");
            }

            var userExists = _dataContext.Set<User>().Any(u => u.Id == updateDto.UserId);
            if (!userExists)
            {
                response.AddError("NewUserId", "The specified NewUserId does not exist.");
            }

            var projectOwnerExists = _dataContext.Set<ProjectOwner>()
                .Any(e => e.ProjectId == updateDto.ProjectId && e.UserId == updateDto.UserId);

            if (projectOwnerExists)
            {
                response.AddError("Validation", "This user has already created the specified project.");
            }

            if (response.HasErrors)
            {
                return BadRequest(response);
            }

            // Update the entity
            projectOwner.ProjectId = updateDto.ProjectId;
            projectOwner.UserId = updateDto.UserId;

            _dataContext.SaveChanges();

            response.Data = new ProjectOwnerGetDto
            {
                ProjectId = projectOwner.ProjectId,
                UserId = projectOwner.UserId,
            };

            return Ok(response);
        }

        [HttpDelete("{projectId}/{userId}")]
        public IActionResult Delete(int projectId, int userId)
        {
            var response = new Response();

            if (projectId <= 0)
            {
                response.AddError("ProjectId", "ProjectId must be a positive number.");
            }

            if (userId <= 0)
            {
                response.AddError("UserId", "UserId must be a positive number.");
            }

            if (response.HasErrors)
            {
                return BadRequest(response);
            }

            var projectOwner = _dataContext.Set<ProjectOwner>()
                .FirstOrDefault(e => e.ProjectId == projectId && e.UserId == userId);

            if (projectOwner == null)
            {
                response.AddError("NotFound", "The specified ProjectUser relationship does not exist.");
                return NotFound(response);
            }

            _dataContext.Set<ProjectOwner>().Remove(projectOwner);
            _dataContext.SaveChanges();

            response.Data = true;
            return Ok(response);
        }
    }
}
