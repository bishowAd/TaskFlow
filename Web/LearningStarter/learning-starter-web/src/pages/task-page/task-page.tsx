import { useEffect, useState } from "react";
import { ApiResponse, TaskGetDto } from "../../constants/types";
import api from "../../config/axios";
import { showNotification } from "@mantine/notifications";
import {
  Box,
  Button,
  Card,
  Container,
  Divider,
  Flex,
  Space,
  Text,
  Title,
} from "@mantine/core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faPlus } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import { routes } from "../../routes";

export const Task = () => {
  const [tasks, setTasks] = useState<TaskGetDto[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();

    async function fetchTasks() {
      const response = await api.get<ApiResponse<TaskGetDto[]>>("/api/tasks");

      if (response.data.hasErrors) {
        showNotification({ message: "Error fetching tasks." });
      }

      if (response.data.data) {
        setTasks(response.data.data);
      }
    }
  }, []);

  const statusMap: Record<number, string> = {
    1: "To Do",
    2: "In Progress",
    3: "Completed",
  };

  const groupedTasks = tasks.reduce((acc, task) => {
    const statusName = statusMap[task.statusId] || "Unknown";
    acc[statusName] = acc[statusName] || [];
    acc[statusName].push(task);
    return acc;
  }, {} as Record<string, TaskGetDto[]>);

  return (
    <Container>
      <Flex direction="row" justify="space-between">
        <Title order={2}>Tasks</Title>
        <Button onClick={() => navigate(routes.taskCreate)}>
          <FontAwesomeIcon icon={faPlus} />
          <Space w={8} />
          New Task
        </Button>
      </Flex>

      <Space h="lg" />

      {Object.entries(groupedTasks).map(([status, taskGroup]) => (
        <div key={status}>
          <Flex justify="space-between" align="center">
            <Text fw={600} size="lg">
              {status}
            </Text>
            <Text size="sm" color="dimmed">
              {taskGroup.length} task(s)
            </Text>
          </Flex>
          <Divider my="sm" />

          <Flex wrap="wrap" gap="md" justify="flex-start">
            {taskGroup.map((task) => (
              <Box key={task.id} style={{ width: 300 }}>
                <Card shadow="sm" padding="lg" radius="md" withBorder>
                  <Card.Section withBorder inheritPadding py="xs">
                    <Title order={4}>{task.title}</Title>
                  </Card.Section>
                  <Space h="sm" />
                  <Text size="sm" c="dimmed">
                    {task.description}
                  </Text>
                  <Space h="sm" />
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

          <Space h="xl" />
        </div>
      ))}
    </Container>
  );
};
