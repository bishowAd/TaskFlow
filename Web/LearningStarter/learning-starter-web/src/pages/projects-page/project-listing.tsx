import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { routes } from "../../routes";
import { ApiResponse, ProjectGetDto } from "../../constants/types";
import { showNotification } from "@mantine/notifications";
import {
  Badge,
  Button,
  Card,
  Container,
  Flex,
  Modal,
  Space,
  SimpleGrid,
  Text,
  Title,
  Pagination,
  Box,
} from "@mantine/core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import api from "../../config/axios";
import { createStyles } from "@mantine/emotion";
import { AppFooter } from "../../components/footer/footer";

const useStyles = createStyles((theme) => ({
  homePageContainer: {
    minHeight: "100vh",
    backgroundColor: "#1d2127",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "4rem 0",
    width: "100%",
  },
  centeredContent: {
    width: "100%",
    maxWidth: "95vw",
    minHeight: "80vh",
    backgroundColor: "#252930",
    borderRadius: "30px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
    padding: "3rem",
    overflowY: "auto",
  },
  glassCard: {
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
  createButton: {
    borderRadius: "30px",
    fontWeight: "normal",
    backgroundColor: "#b20030",
    color: "white",
    "&:hover": {
      backgroundColor: "#8f0026",
    },
  },
  mainTitle: {
    fontSize: "2rem",
    fontWeight: 800,
    color: "white",
  },
  cardTitle: {
    fontSize: "1.3rem",
    fontWeight: 700,
    color: "white",
  },
  projectDescription: {
    marginTop: theme.spacing.xs,
    fontSize: "0.9rem",
    color: "#bbbfc5",
  },
  projectMeta: {
    marginTop: theme.spacing.sm,
    fontSize: "0.75rem",
    color: "#888",
  },
  editButton: {
    fontSize: "0.85rem",
    backgroundColor: "#0052CC",
    color: "white",
    "&:hover": {
      backgroundColor: "#003ea1",
    },
  },
  deleteButton: {
    fontSize: "0.85rem",
    backgroundColor: "#b20030",
    color: "white",
    "&:hover": {
      backgroundColor: "#8f0026",
    },
  },
}));

const limit = 6;

export const ProjectListing = () => {
  const [page, setPage] = useState(1);
  const [allProjects, setAllProjects] = useState<ProjectGetDto[]>([]);
  const [deletingProjectId, setDeletingProjectId] = useState<number | null>(
    null
  );
  const navigate = useNavigate();
  const paginatedProjects = allProjects.slice((page - 1) * limit, page * limit);

  const paginatedProjects = allProjects.slice((page - 1) * limit, page * limit);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await api.get<ApiResponse<ProjectGetDto[]>>(
        "/api/projects"
      );
      if (response.data.hasErrors) {
        showNotification({ color: "red", message: "Error fetching projects." });
        return;
      }
      if (response.data.data) setAllProjects(response.data.data);
    } catch {
      showNotification({
        color: "red",
        message: "Failed to connect to server.",
      });
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await api.delete<ApiResponse<null>>(
        `/api/projects/${id}`
      );
      if (response.data.hasErrors) {
        showNotification({
          color: "blue",
          message: "Failed to delete project.",
        });
        return;
      }
      showNotification({
        color: "blue",
        message: "Project deleted successfully.",
      });
      fetchProjects();
    } catch {
      showNotification({
        color: "red",
        message: "Server error while deleting.",
      });
    }
  };

  const calculateOverdue = (endDate: string) => new Date() > new Date(endDate);

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(date));

  const fetchProjects = async () => {
    try {
      const response = await api.get<ApiResponse<ProjectGetDto[]>>("/api/projects");
      if (response.data.hasErrors) {
        showNotification({ color: "red", message: "Error fetching projects." });
        return;
      }
      if (response.data.data) setAllProjects(response.data.data);
    } catch (error) {
      showNotification({ color: "red", message: "Failed to connect to server." });
    }
  };

  const handleInputChange = (field: keyof ProjectFormData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const response = await api.post<ApiResponse<ProjectGetDto>>("/api/projects", formData);
      if (response.data.hasErrors) {
        showNotification({ color: "red", message: "Failed to create project." });
        setLoading(false);
        return;
      }
      showNotification({ color: "green", message: "Project created successfully." });
      setFormData({
        name: "",
        description: "",
        isCompleted: false,
        startDate: "",
        endDate: "",
      });
      setIsModalOpen(false);
      fetchProjects();
    } catch (error) {
      showNotification({ color: "red", message: "Failed to connect to server." });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await api.delete<ApiResponse<null>>(`/api/projects/${id}`);
      if (response.data.hasErrors) {
        showNotification({ color: "blue", message: "Failed to delete project." });
        return;
      }
      showNotification({ color: "blue", message: "Project deleted successfully." });
      fetchProjects();
    } catch (error) {
      showNotification({ color: "red", message: "Server error while deleting." });
    }
  };

  const calculateOverdue = (endDate: string) => {
    const today = new Date();
    const end = new Date(endDate);
    return today > end;
  };

  const formatToCentralTime = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago', 
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    }).format(date);
  };

  const renderProjectCard = (project: ProjectGetDto) => {
    const overdue = calculateOverdue(project.endDate);

    return (
      <Card key={project.id} shadow="md" padding="lg" radius="md" withBorder>
        <Flex justify="space-between" align="center" mb="xs">
          <Title order={4}>{project.name}</Title>
          {project.isCompleted ? <Badge color="green">Completed</Badge> : overdue ? <Badge color="red">Overdue</Badge> : <Badge color="blue">Ongoing</Badge>}
        </Flex>
        <Text size="sm" c="dimmed" mb="sm">{project.description}</Text>

        <Text size="md" fw={600}>
          Created Date: <Text span size="sm" fw={400}>{formatToCentralTime(project.createDate)}</Text>
        </Text>
        <Text size="md" fw={600}>
          Due Date: <Text span size="sm" fw={400}>{formatToCentralTime(project.endDate)}</Text>
        </Text>
        <Text size="md" fw={600}>
          Updated Date: <Text span size="sm" fw={400}>
            {project.updateDate ? formatToCentralTime(project.updateDate) : "N/A"}
          </Text>
        </Text>

        <Space h="xs" />
        <Flex justify="space-between">
          <Button size="xs" variant="light" onClick={() => navigate(routes.projectUpdate.replace(":id", `${project.id}`))}>
            <FontAwesomeIcon icon={faPencil} /> <Space w={5} /> Edit
          </Button>
          <Button size="xs" color="red" variant="light" onClick={() => setDeletingProjectId(project.id)}>
            <FontAwesomeIcon icon={faTrash} /> <Space w={5} /> Delete
          </Button>
        </Flex>
      </Card>
    );
  };

  return (
    <>
      <div className={classes.homePageContainer}>
        <Container className={classes.centeredContent}>
          <Flex justify="space-between" align="center" mb="lg">
            <Title className={classes.mainTitle}>Projects</Title>
            <Button
              className={classes.createButton}
              onClick={() => navigate(routes.projectCreate)}
            >
              <FontAwesomeIcon icon={faPlus} />
              <Space w={8} />
              New Project
            </Button>
          </Flex>

          <Flex wrap="wrap" gap="xl" justify="space-around">
            {paginatedProjects.map((project) => {
              const overdue = calculateOverdue(project.endDate);
              return (
                <Card
                  key={project.id}
                  className={classes.glassCard}
                  radius="lg"
                  padding="lg"
                  style={{ width: 360 }}
                >
                  <Flex justify="space-between" align="center" mb="xs">
                    <Title order={4}>
                      <Link
                        to={routes.projectTasks.replace(":id", `${project.id}`)}
                        style={{ textDecoration: "none" }}
                      >
                        {project.name}
                      </Link>
                    </Title>

                    {project.isCompleted ? (
                      <Badge color="green">Completed</Badge>
                    ) : overdue ? (
                      <Badge color="red">Overdue</Badge>
                    ) : (
                      <Badge color="blue">Ongoing</Badge>
                    )}
                  </Flex>
                  <Text className={classes.projectDescription}>
                    {project.description}
                  </Text>
                  <Box className={classes.projectMeta}>
                    <Text size="xs">
                      🗓️ Created: {formatDate(project.createDate)}
                    </Text>
                    {/* <Text size="xs">📅 Due: {formatDate(project.endDate)}</Text> */}
                    <Text size="xs">
                      🔄 Updated:{" "}
                      {project.updateDate
                        ? formatDate(project.updateDate)
                        : "N/A"}
                    </Text>
                  </Box>
                  <Space h="md" />
                  <Flex justify="space-around">
                    <Button
                      size="xs"
                      className={classes.editButton}
                      onClick={() =>
                        navigate(
                          routes.projectUpdate.replace(":id", `${project.id}`)
                        )
                      }
                    >
                      <FontAwesomeIcon icon={faPencil} />
                      <Space w={6} />
                      Edit
                    </Button>
                    <Button
                      size="xs"
                      className={classes.deleteButton}
                      onClick={() => setDeletingProjectId(project.id)}
                    >
                      <FontAwesomeIcon icon={faTrash} />
                      <Space w={6} />
                      Delete
                    </Button>
                  </Flex>
                </Card>
              );
            })}
          </Flex>

          <Space h="lg" />
          <Flex justify="center">
            <Pagination
              total={Math.ceil(allProjects.length / limit)}
              value={page}
              onChange={setPage}
            />
          </Flex>

          <Modal
            opened={deletingProjectId !== null}
            onClose={() => setDeletingProjectId(null)}
            title="Confirm Deletion"
            centered
          >
            <Text>Are you sure you want to delete this project?</Text>
            <Space h="md" />
            <Flex justify="flex-end">
              <Button
                variant="outline"
                onClick={() => setDeletingProjectId(null)}
                mr="sm"
              >
                Cancel
              </Button>
              <Button
                color="red"
                onClick={() => {
                  if (deletingProjectId !== null) {
                    handleDelete(deletingProjectId);
                    setDeletingProjectId(null);
                  }
                }}
              >
                Yes, Delete
              </Button>
            </Flex>
          </Modal>
        </Container>
      </div>
      <AppFooter></AppFooter>
    </>
  );
};
