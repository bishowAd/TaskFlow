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
import { createStyles } from "@mantine/emotion";
import { AppFooter } from "../../components/footer/footer";

const useStyles = createStyles((theme) => ({
  homePageContainer: {
    minHeight: '100vh',
    backgroundColor: "#1d2127",
    fontFamily: "'Montserrat', sans-serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "4rem 0",
    width: "100%"
  },
  centeredContent: {
    width: "100%",
    maxWidth: "95vw",
    height: "100%",
    minHeight: "80vh",
    backgroundColor: "#252930",
    borderRadius: "30px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
    padding: "3rem",
    fontFamily: "'Nunito', sans-serif",
    overflowY: "auto",
  },
  mainTitle: {
    fontSize: "2rem",
    fontWeight: 800,
    color: "#ffffff",
    fontFamily: "'Montserrat', sans-serif",
  },
  createButton: {
    borderRadius: "30px",
    fontWeight: "normal",
    backgroundColor: "#b20030",
    color: "white",
    "&:hover": {
      backgroundColor: "#8f0026",
    },
  },
  taskCard: {
    background: "rgba(29, 33, 39, 0.95)",
    borderRadius: "16px",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.3)",
    backdropFilter: "blur(7px)",
    WebkitBackdropFilter: "blur(7px)",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    color: "white",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    "&:hover": {
      transform: "translateY(-5px)",
      boxShadow: "0 12px 30px rgba(0, 0, 0, 0.4)",
    },
  },
  cardTitle: {
    fontSize: "1.2rem",
    fontWeight: 600,
    color: "white",
  },
  cardDescription: {
    fontSize: "0.9rem",
    color: "#bbbfc5",
    marginTop: theme.spacing.xs,
  },
  editButton: {
    marginTop: theme.spacing.md,
    borderRadius: "8px",
    fontSize: "0.85rem",
    fontWeight: 500,
    backgroundColor: "#0052CC",
    color: "white",
    "&:hover": {
      backgroundColor: "#003ea1",
    },
  },
}));

export const MyTasks = () => {
  const [tasks, setTasks] = useState<TaskGetDto[]>([]);
  const [user, setUser] = useState<UserDto | null>(null);
  const navigate = useNavigate();
  const { classes } = useStyles();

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
    <><div className={classes.homePageContainer}>
      <Box className={classes.centeredContent}>
        <Flex justify="space-between" align="center" mb="xl">
          <Title className={classes.mainTitle}>My Tasks</Title>
          <Button className={classes.createButton} onClick={() => navigate(routes.taskCreate)}>
            <FontAwesomeIcon icon={faPencil} />
            <Space w={8} />
            New Task
          </Button>
        </Flex>

        <Flex wrap="wrap" gap="xl" justify="space-around">
          {tasks.map((task) => (
            <Box key={task.id} style={{ width: 360 }}>
              <Card className={classes.taskCard} padding="lg" radius="lg" withBorder>
                <Card.Section inheritPadding py="sm">
                  <Title order={4} className={classes.cardTitle}>
                    {task.title}
                  </Title>
                </Card.Section>

                <Text className={classes.cardDescription}>
                  {task.description}
                </Text>

                <Button
                  size="xs"
                  fullWidth
                  className={classes.editButton}
                  onClick={() => navigate(routes.taskUpdate.replace(":id", `${task.id}`))}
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
    </div><AppFooter></AppFooter></>
  );
};
