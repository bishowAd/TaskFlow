import { useEffect, useState } from "react";
import {
  ApiResponse,
  TaskCreateUpdateDto,
  TaskGetDto,
  ProjectGetDto,
  UserDto,
  SprintGetDto,
  TaskStatusGetDto,
} from "../../constants/types";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../config/axios";
import { showNotification } from "@mantine/notifications";
import { useForm } from "@mantine/form";
import {
  Button,
  Container,
  Flex,
  Select,
  Space,
  TextInput,
} from "@mantine/core";
import { routes } from "../../routes";

export const TaskUpdate = () => {
  const [task, setTask] = useState<TaskGetDto>();
  const [projects, setProjects] = useState<{ value: string; label: string }[]>([]);
  const [users, setUsers] = useState<{ value: string; label: string }[]>([]);
  const [sprints, setSprints] = useState<{ value: string; label: string }[]>([]);
  const [statuses, setStatuses] = useState<{ value: string; label: string }[]>([]);
  const navigate = useNavigate();
  const { id } = useParams();

  const mantineForm = useForm<TaskCreateUpdateDto>({
    initialValues: {
      title: "",
      description: "",
      projectId: 0,
      assignedToUserId: 0,
      sprintId: 0,
      statusId: 1,
    },
    validate: {
      title: (value) => (value ? null : "Title is required"),
      description: (value) => (value ? null : "Description is required"),
      projectId: (value) => (value > 0 ? null : "Select a project"),
      assignedToUserId: (value) => (value > 0 ? null : "Select a user"),
      sprintId: (value) => (value > 0 ? null : "Select a sprint"),
      statusId: (value) => (value > 0 ? null : "Select a status"),
    },
  });

  useEffect(() => {
    fetchTask();
    fetchDropdownData();

    async function fetchTask() {
      const response = await api.get<ApiResponse<TaskGetDto>>(`/api/tasks/${id}`);

      if (response.data.hasErrors) {
        showNotification({ message: "Error finding task", color: "red" });
      }

      if (response.data.data) {
        setTask(response.data.data);
        mantineForm.setValues(response.data.data);
        mantineForm.resetDirty();
      }
    }

    async function fetchDropdownData() {
      const [projectRes, userRes, sprintRes, statusRes] = await Promise.all([
        api.get<ApiResponse<ProjectGetDto[]>>("/api/projects"),
        api.get<ApiResponse<UserDto[]>>("/api/users"),
        api.get<ApiResponse<SprintGetDto[]>>("/api/sprints"),
        api.get<ApiResponse<TaskStatusGetDto[]>>("/api/taskstatuses"),
      ]);

      if (projectRes.data.data)
        setProjects(projectRes.data.data.map(p => ({ value: p.id.toString(), label: p.name })));

      if (userRes.data.data)
        setUsers(userRes.data.data.map(u => ({ value: u.id.toString(), label: u.firstName + " " + u.lastName })));

      if (sprintRes.data.data)
        setSprints(sprintRes.data.data.map(s => ({ value: s.id.toString(), label: s.name })));

      if (statusRes.data.data)
        setStatuses(statusRes.data.data.map(s => ({ value: s.id.toString(), label: s.name })));
    }
  }, [id]);

  const submitTask = async (values: TaskCreateUpdateDto) => {
    const response = await api.put<ApiResponse<TaskGetDto>>(`/api/tasks/${id}`, values);

    if (response.data.hasErrors) {
      showNotification({ message: "Error updating task", color: "red" });
    }

    if (response.data.data) {
      navigate(routes.task);
    }
  };

  return (
    <Container>
      {task && (
        <form onSubmit={mantineForm.onSubmit(submitTask)}>
          <TextInput
            {...mantineForm.getInputProps("title")}
            label="Title"
            withAsterisk
          />
          <TextInput
            {...mantineForm.getInputProps("description")}
            label="Description"
            withAsterisk
          />

          <Select
            label="Project"
            data={projects}
            withAsterisk
            value={mantineForm.values.projectId.toString()}
            onChange={(value) => mantineForm.setFieldValue("projectId", parseInt(value || "0"))}
          />

          <Select
            label="Assigned User"
            data={users}
            withAsterisk
            value={mantineForm.values.assignedToUserId.toString()}
            onChange={(value) => mantineForm.setFieldValue("assignedToUserId", parseInt(value || "0"))}
          />

          <Select
            label="Sprint"
            data={sprints}
            withAsterisk
            value={mantineForm.values.sprintId.toString()}
            onChange={(value) => mantineForm.setFieldValue("sprintId", parseInt(value || "0"))}
          />

          <Select
            label="Status"
            data={statuses}
            withAsterisk
            value={mantineForm.values.statusId.toString() || "1"}
            onChange={(value) => mantineForm.setFieldValue("statusId", parseInt(value || "1"))}
          />

          <Space h={18} />
          <Flex direction="row" gap="md">
            <Button type="submit">Submit</Button>
            <Button
              type="button"
              onClick={() => {
                navigate(routes.task);
              }}
              variant="outline"
            >
              Cancel
            </Button>
          </Flex>
        </form>
      )}
    </Container>
  );
};
