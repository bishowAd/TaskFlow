import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ApiResponse, TaskGetDto, SprintGetDto } from "../../constants/types";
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

export const SprintTasks = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<TaskGetDto[]>([]);
  const [sprint, setSprint] = useState<SprintGetDto | null>(null);

  useEffect(() => {
    fetchSprintAndTasks();

    async function fetchSprintAndTasks() {
      try {
        // Fetch sprint info
        const sprintResponse = await api.get<ApiResponse<SprintGetDto>>(
          `/api/sprints/${id}`
        );
        if (sprintResponse.data.hasErrors || !sprintResponse.data.data) {
          showNotification({ message: "Error fetching sprint", color: "red" });
          return;
        }
        setSprint(sprintResponse.data.data);

        // Fetch all tasks and filter
        const taskResponse = await api.get<ApiResponse<TaskGetDto[]>>("/api/tasks");
        if (taskResponse.data.hasErrors || !taskResponse.data.data) {
          showNotification({ message: "Error fetching tasks", color: "red" });
          return;
        }
        const filtered = taskResponse.data.data.filter(
          (task) => task.sprintId === Number(id)
        );
        setTasks(filtered);
      } catch (error) {
        showNotification({ message: "An error occurred", color: "red" });
      }
    }
  }, [id]);

  return (
    <Container>
      <Flex justify="space-between" align="center">
        <Title order={2}>
          Tasks for Sprint: {sprint?.name ?? `#${id}`}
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
                onClick={() =>
                  navigate(routes.taskUpdate.replace(":id", `${task.id}`))
                }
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
