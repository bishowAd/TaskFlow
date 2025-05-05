import { ProjectDelete } from "../pages/projects-page/project-delete";
import { ProjectListing } from "../pages/projects-page/project-listing";
import { MyTasks } from "../pages/task-page/my-task";

//This is where you will declare all of your routes (the ones that show up in the search bar)
export const routes = {
  root: `/`,
  home: `/home`,
  user: `/user`,
  sprintPage: `/sprints`,
  sprintUpdate : `/sprints/:id`,
  task: `/tasks`,
  taskUpdate: `/tasks/:id`,
  taskCreate: `/tasks/create`,
  projectListing: '/projects',
  projectUpdate: '/projects/:id',
  projectCreate: '/projects/create',
  ProjectDelete: '/projects/delete/:id',
  projectTasks: "/projects/:id/tasks",
  myTasks: "/mytasks",
  timeentry: `/timeentry`,
  sprintTasks: "/sprints/:id/tasks",
  taskDetails: "/tasks/:id/details",
};
