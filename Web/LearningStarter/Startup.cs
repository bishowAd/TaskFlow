using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using IdentityModel;
using LearningStarter.Data;
using LearningStarter.Entities;
using LearningStarter.Services;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.OpenApi.Models;
using Swashbuckle.AspNetCore.SwaggerGen;
using Task = System.Threading.Tasks.Task;
using TaskStatus = System.Threading.Tasks.TaskStatus;

namespace LearningStarter;

public class Startup
{
    public Startup(IConfiguration configuration)
    {
        Configuration = configuration;
    }

    private IConfiguration Configuration { get; }

    // This method gets called by the runtime. Use this method to add services to the container.
    public void ConfigureServices(IServiceCollection services)
    {
        services.AddCors();
        services.AddControllers();

        services.AddHsts(options =>
        {
            options.MaxAge = TimeSpan.MaxValue;
            options.Preload = true;
            options.IncludeSubDomains = true;
        });

        services.AddDbContext<DataContext>(options =>
        {
            options.UseSqlServer(Configuration.GetConnectionString("DefaultConnection"));
        });

        services.AddIdentity<User, Role>(
                options =>
                {
                    options.SignIn.RequireConfirmedAccount = false;
                    options.Password.RequireNonAlphanumeric = false;
                    options.Password.RequireLowercase = false;
                    options.Password.RequireUppercase = false;
                    options.Password.RequireDigit = false;
                    options.Password.RequiredLength = 8;
                    options.ClaimsIdentity.UserIdClaimType = JwtClaimTypes.Subject;
                    options.ClaimsIdentity.UserNameClaimType = JwtClaimTypes.Name;
                    options.ClaimsIdentity.RoleClaimType = JwtClaimTypes.Role;
                })
            .AddEntityFrameworkStores<DataContext>();

        services.AddMvc();

        services
            .AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
            .AddCookie(options =>
            {
                options.Events.OnRedirectToLogin = context =>
                {
                    context.Response.StatusCode = 401;
                    return Task.CompletedTask;
                };
            });

        services.AddAuthorization();

        // Swagger
        services.AddSwaggerGen(c =>
        {
            c.SwaggerDoc("v1", new OpenApiInfo
            {
                Title = "Learning Starter Server",
                Version = "v1",
                Description = "Description for the API goes here.",
            });

            c.CustomOperationIds(apiDesc => apiDesc.TryGetMethodInfo(out var methodInfo) ? methodInfo.Name : null);
            c.MapType(typeof(IFormFile), () => new OpenApiSchema { Type = "file", Format = "binary" });
        });

        services.AddSpaStaticFiles(config =>
        {
            config.RootPath = "learning-starter-web/build";
        });

        services.AddHttpContextAccessor();

        // configure DI for application services
        services.AddSingleton<IHttpContextAccessor, HttpContextAccessor>();
        services.AddScoped<IAuthenticationService, AuthenticationService>();
    }

    // This method gets called by the runtime. Use this method to configure the HTTP request pipeline.
    public void Configure(IApplicationBuilder app, IWebHostEnvironment env, DataContext dataContext)
    {
        dataContext.Database.EnsureDeleted();
        dataContext.Database.EnsureCreated();
        
        app.UseHsts();
        app.UseHttpsRedirection();
        app.UseStaticFiles();
        app.UseSpaStaticFiles();
        app.UseRouting();
        app.UseAuthentication();
        app.UseAuthorization();

        // global cors policy
        app.UseCors(x => x
            .AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader());

        // Enable middleware to serve generated Swagger as a JSON endpoint.
        app.UseSwagger(options =>
        {
            options.SerializeAsV2 = true;
        });

        // Enable middleware to serve swagger-ui (HTML, JS, CSS, etc.),
        // specifying the Swagger JSON endpoint.
        app.UseSwaggerUI(c =>
        {
            c.SwaggerEndpoint("/swagger/v1/swagger.json", "Learning Starter Server API V1");
        });

        app.UseAuthentication();
        app.UseAuthorization();

        app.UseEndpoints(x => x.MapControllers());

        app.UseSpa(spa =>
        {
            spa.Options.SourcePath = "learning-starter-web";
            if (env.IsDevelopment())
            {
                spa.UseProxyToSpaDevelopmentServer("http://localhost:3001");
            }
        });
        
        using var scope = app.ApplicationServices.CreateScope();
        var userManager = scope.ServiceProvider.GetService<UserManager<User>>();
        var roleManager = scope.ServiceProvider.GetService<RoleManager<Role>>();

        SeedRoles(dataContext, roleManager).Wait();
        SeedUsers(dataContext, userManager).Wait();
        SeedProjects(dataContext);
        SeedSprints(dataContext);
        SeedTasks(dataContext);
        SeedTaskStatuses(dataContext);
    }

    private static void SeedProjects(DataContext dataContext)
    {
        if (dataContext.Set<Project>().Any())
        {
            return;
        }

        var projectsToSeed = new List<Project>()
        {
            new()
            {
                Name = "Project 1",
                Description = "This is Project 1111",
                CreateDate = DateTime.Now,
                UpdateDate = DateTime.Now,
                EndDate = new DateTime(2025, 6, 1, 17, 0, 0)
            },
            new()
            {
                Name = "Project 2",
                Description = "This is Project 2",
                CreateDate = DateTime.Now,
                UpdateDate = DateTime.Now,
                EndDate = new DateTime(2025, 6, 5, 17, 0, 0)
            }
        };
        dataContext.Set<Project>().AddRange(projectsToSeed);
        dataContext.SaveChanges();
    } 
    private static void SeedTaskStatuses(DataContext dataContext)
    {
        if (dataContext.Set<TaskStatuses>().Any())
        {
            return;
        }

        var taskStatusesToSeed = new List<TaskStatuses>()
        {
            new()
            {
                Name = "To Do",
            },
            new()
            {
                Name = "In Progress",
            },
            new()
            {
                Name = "Completed",
            }
        };
        dataContext.Set<TaskStatuses>().AddRange(taskStatusesToSeed);
        dataContext.SaveChanges();
    }
   
    private static void SeedSprints(DataContext dataContext)
    {
        if (dataContext.Set<Sprint>().Any())
        {
            return;
        }

        var sprintsToSeed = new List<Sprint>()
        {
            new()
            {
                Name = "Sprint 1",
                ProjectId = 1,
                Description = "This is Sprint 1",
                IsCompleted = true,
            },
            new()
            {
                Name = "Sprint 2",
                ProjectId = 2,
                Description = "This is Sprint 2",
                IsCompleted = true,
            },
            new()
            {
                Name = "Sprint 3",
                ProjectId = 2,
                Description = "This is Sprint 3",
                IsCompleted = false,
            }
        };
        dataContext.Set<Sprint>().AddRange(sprintsToSeed);
        dataContext.SaveChanges();
    }
    
    private static void SeedTasks(DataContext dataContext)
    {
        if (dataContext.Set<Taskes>().Any())
        {
            return;
        }

        var tasksToSeed = new List<Taskes>()
        {
            new()
            {
                Title = "Task 1",
                Description = "This is Task 1",
                ProjectId = 1,
                AssignedToUserId = 1,
                SprintId = 1,
                StatusId = 1,
                DueDate = DateTime.Today,
            },
            new()
            {
                Title = "Task 2",
                Description = "This is Task 2",
                ProjectId = 1,
                AssignedToUserId = 1,
                SprintId = 1,
                StatusId = 1,
                DueDate = DateTime.Today,
            },
            new()
            {
                Title = "Task 3",
                Description = "This is Task 3",
                ProjectId = 1,
                AssignedToUserId = 1,
                SprintId = 1,
                StatusId = 1,
                DueDate = DateTime.Today,
            },
            new()
            {
                Title = "Task 4",
                Description = "This is Task 4",
                ProjectId = 1,
                AssignedToUserId = 1,
                SprintId = 1,
                StatusId = 1,
                DueDate = DateTime.Today,
            }
        };
        dataContext.Set<Taskes>().AddRange(tasksToSeed);
        dataContext.SaveChanges();
    }

    private static async Task SeedUsers(DataContext dataContext, UserManager<User> userManager)
    {
        var numUsers = dataContext.Users.Count();

        if (numUsers == 0)
        {
            var seededUser = new User
            {
                FirstName = "Seeded",
                LastName = "User",
                Email = "seeded@email.com",
                UserName = "admin",
            };

            await userManager.CreateAsync(seededUser, "Password");
            await userManager.AddToRoleAsync(seededUser, "Admin");
            await dataContext.SaveChangesAsync();
        }
    }
    
    private static async Task SeedRoles(DataContext dataContext, RoleManager<Role> roleManager)
    {
        var numRoles = dataContext.Roles.Count();

        if (numRoles == 0)
        {
            var seededRole = new Role
            {
                Name = "Admin"
            };

            await roleManager.CreateAsync(seededRole);
            await dataContext.SaveChangesAsync();
        }
    }
}
