import { useEffect, useState } from "react";
import { ApiResponse, TaskGetDto } from "../../constants/types";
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
  Divider,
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
    <Container py="xl">
      <Flex justify="space-between" align="center" mb="xl">
        <Title order={2}>All Tasks</Title>
        <Button
          onClick={() => navigate(routes.taskCreate)}
          leftSection={<FontAwesomeIcon icon={faPlus} />}
        >
          New Task
        </Button>
      </Flex>

      {Object.entries(groupedTasks).map(([status, taskGroup]) => (
        <Box key={status} mb="xl">
          <Flex justify="space-between" align="center" mb="md">
            <Title order={3}>{status}</Title>
            <Text size="sm" c="dimmed">
              {taskGroup.length} task(s)
            </Text>
          </Flex>
          <Divider mb="md" />

          <Flex wrap="wrap" gap="lg" justify="flex-start">
            {taskGroup.map((task) => (
              <Box key={task.id} style={{ width: 300 }}>
                <Card
                  shadow="sm"
                  padding="lg"
                  radius="lg"
                  withBorder
                  style={{
                    background: "rgba(29, 33, 39, 0.95)",
                    color: "white",
                    border: "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  <Card.Section inheritPadding py="sm">
                    <Title order={4} style={{ color: "white" }}>
                      {task.title}
                    </Title>
                  </Card.Section>

                  <Text size="sm" c="dimmed" mt="sm">
                    {task.description}
                  </Text>

                  <Button
                    size="xs"
                    fullWidth
                    mt="md"
                    style={{
                      backgroundColor: "#0052CC",
                      color: "white",
                      borderRadius: "8px",
                    }}
                    onClick={() =>
                      navigate(routes.taskUpdate.replace(":id", `${task.id}`))
                    }
                  >
                    <FontAwesomeIcon icon={faPencil} />
                    <Space w={6} />
                    Edit
                  </Button>
                </Card>
              </Box>
            ))}
          </Flex>
        </Box>
      ))}
    </Container>
  );
};
