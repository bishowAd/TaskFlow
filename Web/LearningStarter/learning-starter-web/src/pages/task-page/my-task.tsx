import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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
import { showNotification } from "@mantine/notifications";
import api from "../../config/axios";
import { ApiResponse, TaskGetDto, UserDto } from "../../constants/types";
import { routes } from "../../routes";

export const MyTasks = () => {
  const [tasks, setTasks] = useState<TaskGetDto[]>([]);
  const [user, setUser] = useState<UserDto | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCurrentUserAndTasks = async () => {
      try {
        const userResponse = await api.get<ApiResponse<UserDto>>("/api/get-current-user");
        if (userResponse.data.hasErrors || !userResponse.data.data) {
          showNotification({ message: "You must be logged in", color: "red" });
          return;
        }

        const currentUser = userResponse.data.data;
        setUser(currentUser);

        const taskResponse = await api.get<ApiResponse<TaskGetDto[]>>(
          `/api/tasks/assigned-to/${currentUser.id}`
        );

        if (taskResponse.data.hasErrors || !taskResponse.data.data) {
          showNotification({ message: "Error fetching tasks", color: "red" });
          return;
        }

        setTasks(taskResponse.data.data);
      } catch (error) {
        showNotification({ message: "An error occurred", color: "red" });
      }
    };

    fetchCurrentUserAndTasks();
  }, []);

  return (
    <Container>
      <Flex justify="space-between" align="center">
        <Title order={2}>My Tasks</Title>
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
