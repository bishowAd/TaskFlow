import { Route, Routes as Switch, Navigate } from "react-router-dom";
import { LandingPage } from "../pages/landing-page/landing-page";
import { NotFoundPage } from "../pages/not-found";
import { useUser } from "../authentication/use-auth";
import { UserSignUp } from "../pages/user-page/user-page";
import { PageWrapper } from "../components/page-wrapper/page-wrapper";
import { routes } from ".";
import { Task } from "../pages/task-page/task-page";
import { TaskUpdate } from "../pages/task-page/task-update";
import { TaskCreate } from "../pages/task-page/task-create";
import { ProjectListing } from "../pages/projects-page/project-listing";
import { ProjectUpdate } from "../pages/projects-page/project-update";
import { ProjectCreate } from "../pages/projects-page/project-create";
import { SprintPage } from "../pages/sprint-page/sprint-page";
import { SprintUpdate} from "../pages/sprint-page/sprint-update";
import { ProjectTasks } from "../pages/task-page/project-task";
import { MyTasks } from "../pages/task-page/my-task";
import TimeEntries from "../pages/time-entry/time-entry";
import { SprintTasks } from "../pages/task-page/sprint-task";
import { TaskDetails } from "../pages/task-page/task-detail";


export const Routes = () => {
  const user = useUser();

  return (
    <>
      <Switch>
        {/* PUBLIC ROUTE: Signup Page */}
        <Route path={routes.user} element={<UserSignUp />} />

        {/* PROTECTED ROUTES: Require Auth, include navbar */}
        <Route
          path="*"
          element={
            <PageWrapper user={user}>
              <Switch>
                <Route path={routes.home} element={<LandingPage />} />
                <Route path={routes.projectListing} element={<ProjectListing />} />
                <Route path={routes.projectUpdate} element={<ProjectUpdate />} />
                <Route path={routes.projectCreate} element={<ProjectCreate />} />
                <Route path={routes.projectTasks} element={<ProjectTasks />} />
                <Route path={routes.myTasks} element={<MyTasks />} />
                <Route path={routes.sprintTasks} element={<SprintTasks />} />
                <Route path={routes.taskDetails} element={<TaskDetails />} />
                <Route path={routes.task} element={<Task />} />
                <Route path={routes.taskCreate} element={<TaskCreate />} />
                <Route path={routes.taskUpdate} element={<TaskUpdate />} />
                <Route path={routes.timeentry} element={<TimeEntries />} />
                <Route path={routes.sprintPage} element={<SprintPage />} />
                <Route path={routes.sprintUpdate} element={<SprintUpdate />} />
                <Route path={routes.root} element={<Navigate to={routes.home} />} />
                <Route path="*" element={<NotFoundPage />} />
              </Switch>
            </PageWrapper>
          }
        />
      </Switch>
    </>
  );
};

