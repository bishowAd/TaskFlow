import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ApiResponse, TaskGetDto, ProjectGetDto } from "../../constants/types";
import api from "../../config/axios";
import { showNotification } from "@mantine/notifications";
import {
  Box,
  Button,
  Card,
  Container,
  Flex,
  Space,
  Text,
  Title,
} from "@mantine/core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil } from "@fortawesome/free-solid-svg-icons";
import { routes } from "../../routes";

export const ProjectTasks = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<TaskGetDto[]>([]);
  const [project, setProject] = useState<ProjectGetDto | null>(null);

  useEffect(() => {
    if (!id) return;

    fetchProjectAndTasks();

    async function fetchProjectAndTasks() {
      try {
        const [tasksRes, projectRes] = await Promise.all([
          api.get<ApiResponse<TaskGetDto[]>>("/api/tasks"),
          api.get<ApiResponse<ProjectGetDto>>(`/api/projects/${id}`),
        ]);

        if (tasksRes.data.hasErrors || projectRes.data.hasErrors) {
          showNotification({ message: "Error fetching project or tasks" });
          return;
        }

        setTasks(
          tasksRes.data.data?.filter((task) => task.projectId === Number(id)) ?? []
        );
        setProject(projectRes.data.data ?? null);
      } catch (error) {
        showNotification({ message: "An error occurred while loading data" });
      }
    }
  }, [id]);

  return (
    <Container>
      <Flex justify="space-between" align="center">
        <Title order={2}>
          Tasks for {project ? project.name : "Loading..."}
        </Title>
        <Button onClick={() => navigate(routes.taskCreate)}>
          <FontAwesomeIcon icon={faPencil} />
          <Space w={8} />
          New Task
        </Button>
      </Flex>
      <Space h="md" />
      <Flex wrap="wrap" gap="md">
        {tasks.map((task) => (
          <Box key={task.id} style={{ width: 300 }}>
            <Card shadow="sm" padding="lg" radius="md" withBorder>
              <Card.Section withBorder inheritPadding py="xs">
                <Title order={5}>{task.title}</Title>
              </Card.Section>
              <Space h="sm" />
              <Text size="sm" c="dimmed">{task.description}</Text>
              <Button
                size="xs"
                variant="light"
                onClick={() => navigate(routes.taskUpdate.replace(":id", `${task.id}`))}
              >
                <FontAwesomeIcon icon={faPencil} />
                <Space w={5} />
                Edit
              </Button>
            </Card>
          </Box>
        ))}
      </Flex>
    </Container>
  );
};
