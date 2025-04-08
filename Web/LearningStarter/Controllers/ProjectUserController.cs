using Microsoft.AspNetCore.Mvc;
using LearningStarter.Data;
using LearningStarter.Entities;
using LearningStarter.Common;
using System.Linq;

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
                .Select(pu => new ProjectUserGetDto
                {
                    ProjectId = pu.ProjectId,
                    UserId = pu.UserId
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

            var projectExists = _dataContext.Set<Project>().Any(p => p.Id == createDto.ProjectId);
            var userExists = _dataContext.Set<User>().Any(u => u.Id == createDto.UserId);

            if (!projectExists)
                response.AddError("Project", "Project not found.");
            if (!userExists)
                response.AddError("User", "User not found.");

            var alreadyExists = _dataContext.Set<ProjectUser>()
                .Any(pu => pu.ProjectId == createDto.ProjectId && pu.UserId == createDto.UserId);
            if (alreadyExists)
                response.AddError("Validation", "User already assigned to project.");

            if (response.HasErrors)
                return BadRequest(response);

            var projectUser = new ProjectUser
            {
                ProjectId = createDto.ProjectId,
                UserId = createDto.UserId
            };

            _dataContext.Set<ProjectUser>().Add(projectUser);
            _dataContext.SaveChanges();

            response.Data = new ProjectUserGetDto
            {
                ProjectId = projectUser.ProjectId,
                UserId = projectUser.UserId
            };

            return Created("", response);
        }
        [HttpGet("project/{projectId}/users")]
        public IActionResult GetUsersByProjectId(int projectId)
        {
            var response = new Response();

            var projectExists = _dataContext.Projects.Any(p => p.Id == projectId);
            if (!projectExists)
            {
                response.AddError("NotFound", "Project not found.");
                return NotFound(response);
            }

            var users = _dataContext.ProjectUsers
                .Where(pu => pu.ProjectId == projectId)
                .Select(pu => new
                {
                    pu.UserId,
                    pu.User.FirstName,
                    pu.User.LastName,
                    pu.User.Email 
                })
                .ToList();

            response.Data = users;
            return Ok(response);
        }


        [HttpDelete("{projectId}/{userId}")]
        public IActionResult Delete(int projectId, int userId)
        {
            var response = new Response();

            var projectUser = _dataContext.Set<ProjectUser>()
                .FirstOrDefault(pu => pu.ProjectId == projectId && pu.UserId == userId);

            if (projectUser == null)
            {
                response.AddError("NotFound", "User not assigned to this project.");
                return NotFound(response);
            }

            _dataContext.Set<ProjectUser>().Remove(projectUser);
            _dataContext.SaveChanges();

            response.Data = true;
            return Ok(response);
        }
    }
}
