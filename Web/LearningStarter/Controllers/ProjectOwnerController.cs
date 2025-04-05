using System.Linq;
using LearningStarter.Common;
using LearningStarter.Data;
using LearningStarter.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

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
                .Select(e => new 
                {
                    ProjectId = e.ProjectId,
                    UserId = e.UserId
                })
                .ToList();

            response.Data = data;
            return Ok(response);
        }
        
        [HttpGet("{userId}")]
        public IActionResult GetProjectsByUser(int userId)
        {
            var response = new Response();
            var projects = _dataContext.Set<ProjectOwner>()
                .Where(po => po.UserId == userId)
                .Include(po => po.Project)
                .Select(po => new 
                {
                    po.Project.Id,
                    po.Project.Name,
                    po.Project.Description
                })
                .ToList();

            if (!projects.Any())
            {
                response.AddError("NotFound", "No projects found for this user.");
                return NotFound(response);
            }

            response.Data = projects;
            return Ok(response);
        }
        
        [HttpGet("project/{projectId}")]
        public IActionResult GetUsersByProject(int projectId)
        {
            var response = new Response();
            var users = _dataContext.Set<ProjectOwner>()
                .Where(po => po.ProjectId == projectId)
                .Include(po => po.User)
                .Select(po => new 
                {
                    po.User.Id,
                    po.User.FirstName,
                    po.User.Email
                })
                .ToList();

            if (!users.Any())
            {
                response.AddError("NotFound", "No users found for this project.");
                return NotFound(response);
            }

            response.Data = users;
            return Ok(response);
        }
        
        [HttpPost]
        public IActionResult Create([FromBody] ProjectOwnerCreateDto createDto)
        {
            var response = new Response();

            if (createDto.ProjectId <= 0 || createDto.UserId <= 0)
            {
                response.AddError("Validation", "Invalid ProjectId or UserId.");
                return BadRequest(response);
            }

            var projectExists = _dataContext.Set<Project>().Any(p => p.Id == createDto.ProjectId);
            var userExists = _dataContext.Set<User>().Any(u => u.Id == createDto.UserId);

            if (!projectExists || !userExists)
            {
                response.AddError("Validation", "Invalid Project or User.");
                return BadRequest(response);
            }

            var exists = _dataContext.Set<ProjectOwner>()
                .Any(po => po.ProjectId == createDto.ProjectId && po.UserId == createDto.UserId);

            if (exists)
            {
                response.AddError("Validation", "This user is already linked to the project.");
                return BadRequest(response);
            }

            var projectOwner = new ProjectOwner
            {
                ProjectId = createDto.ProjectId,
                UserId = createDto.UserId
            };

            _dataContext.Set<ProjectOwner>().Add(projectOwner);
            _dataContext.SaveChanges();
            var data = _dataContext.Set<ProjectOwner>()
                .Select(e => new ProjectOwnerGetDto
                {
                    ProjectId = e.ProjectId,
                    UserId = e.UserId,
                })
                .ToList();

            response.Data = data;
            return Created("", response);
        }

        [HttpDelete("{projectId}/{userId}")]
        public IActionResult Delete(int projectId, int userId)
        {
            var response = new Response();
            var projectOwner = _dataContext.Set<ProjectOwner>()
                .FirstOrDefault(po => po.ProjectId == projectId && po.UserId == userId);

            if (projectOwner == null)
            {
                response.AddError("NotFound", "This user is not linked to the project.");
                return NotFound(response);
            }

            _dataContext.Set<ProjectOwner>().Remove(projectOwner);
            _dataContext.SaveChanges();

            response.Data = true;
            return Ok(response);
        }
    }
}
