/*
using System;
using System.Linq;
using LearningStarter.Common;
using LearningStarter.Data;
using LearningStarter.Entities;
using Microsoft.AspNetCore.Mvc;

namespace LearningStarter.Controllers
{
    [ApiController]
    [Route("api/project-users")]
    public class ProjectUserController : ControllerBase
    {
        private readonly DataContext _dataContext;

        public ProjectUserController(DataContext dataContext)
        {
            _dataContext = dataContext;
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            var response = new Response();

            var data = _dataContext.Set<ProjectUser>()
                .Select(e => new ProjectUserGetDto
                {
                    ProjectId = e.ProjectId,
                    UserId = e.UserId,
                    CreatedAt = e.CreatedAt
                })
                .ToList();

            response.Data = data;
            return Ok(response);
        }

        [HttpPost]
        public IActionResult Create([FromBody] ProjectUserCreateDto createDto)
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

            var projectExists = _dataContext.Set<ProjectUser>().Any(p => p.ProjectId == createDto.ProjectId);
            if (!projectExists)
            {
                response.AddError("ProjectId", "The specified ProjectId does not exist.");
            }

            var userExists = _dataContext.Set<User>().Any(u => u.Id == createDto.UserId);
            if (!userExists)
            {
                response.AddError("UserId", "The specified UserId does not exist.");
            }

            var projectUserExists = _dataContext.Set<ProjectUser>()
                .Any(e => e.ProjectId == createDto.ProjectId && e.UserId == createDto.UserId);

            if (projectUserExists)
            {
                response.AddError("Validation", "This user is already assigned to the project.");
            }

            if (response.HasErrors)
            {
                return BadRequest(response);
            }

            var projectUser = new ProjectUser
            {
                ProjectId = createDto.ProjectId,
                UserId = createDto.UserId,
                CreatedAt = DateTimeOffset.Now
            };

            _dataContext.Set<ProjectUser>().Add(projectUser);
            _dataContext.SaveChanges();

            response.Data = new ProjectUserGetDto
            {
                ProjectId = projectUser.ProjectId,
                UserId = projectUser.UserId,
                CreatedAt = projectUser.CreatedAt
            };

            return Created("", response);
        }

        [HttpPut("{projectId}/{userId}")]
        public IActionResult Update([FromBody] ProjectUserUpdateDto updateDto, int projectId, int userId)
        {
            var response = new Response();

            var projectUser = _dataContext.Set<ProjectUser>()
                .FirstOrDefault(e => e.ProjectId == projectId && e.UserId == userId);

            if (projectUser == null)
            {
                response.AddError("NotFound", "The specified ProjectUser relationship does not exist.");
                return NotFound(response);
            }

            // Validate new ProjectId and UserId
            if (updateDto.NewProjectId <= 0)
            {
                response.AddError("NewProjectId", "NewProjectId must be a positive number.");
            }

            if (updateDto.NewUserId <= 0)
            {
                response.AddError("NewUserId", "NewUserId must be a positive number.");
            }

            var projectExists = _dataContext.Set<ProjectUser>().Any(p => p.ProjectId == updateDto.NewProjectId);
            if (!projectExists)
            {
                response.AddError("NewProjectId", "The specified NewProjectId does not exist.");
            }

            var userExists = _dataContext.Set<User>().Any(u => u.Id == updateDto.NewUserId);
            if (!userExists)
            {
                response.AddError("NewUserId", "The specified NewUserId does not exist.");
            }

            var projectUserExists = _dataContext.Set<ProjectUser>()
                .Any(e => e.ProjectId == updateDto.NewProjectId && e.UserId == updateDto.NewUserId);

            if (projectUserExists)
            {
                response.AddError("Validation", "This user is already assigned to the specified project.");
            }

            if (response.HasErrors)
            {
                return BadRequest(response);
            }

            // Update the entity
            projectUser.ProjectId = updateDto.NewProjectId;
            projectUser.UserId = updateDto.NewUserId;

            _dataContext.SaveChanges();

            response.Data = new ProjectUserGetDto
            {
                ProjectId = projectUser.ProjectId,
                UserId = projectUser.UserId,
                CreatedAt = projectUser.CreatedAt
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

            var projectUser = _dataContext.Set<ProjectUser>()
                .FirstOrDefault(e => e.ProjectId == projectId && e.UserId == userId);

            if (projectUser == null)
            {
                response.AddError("NotFound", "The specified ProjectUser relationship does not exist.");
                return NotFound(response);
            }

            _dataContext.Set<ProjectUser>().Remove(projectUser);
            _dataContext.SaveChanges();

            response.Data = true;
            return Ok(response);
        }
    }
}

*/
