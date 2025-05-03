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
import { showNotification } from "@mantine/notifications";
import { useEffect, useState } from "react";
import api from "../../config/axios";
import { ApiResponse, ProjectGetDto } from "../../constants/types";
import { Link, useNavigate } from "react-router-dom";
import { routes } from "../../routes";
import { createStyles } from "@mantine/emotion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";

export const ProjectListing = () => {
  const [projects, setprojects] = useState<ProjectGetDto[]>();
  const navigate = useNavigate();
  const { classes } = useStyles();

  useEffect(() => {
    fetchProjects();

    async function fetchProjects() {
      const response = await api.get<ApiResponse<ProjectGetDto[]>>(
        "/api/projects"
      );
      if (response.data.hasErrors) {
        showNotification({ message: "Error fetching projects." });
      }
      if (response.data.data) {
        setprojects(response.data.data);
      }
    }
  }, []);

  return (
    <div className={classes.homePageContainer}>
      <Container size="md">
        <Box className={classes.centeredContent}>
          <Flex direction="row" justify="space-between" style={{ width: "100%" }}>
            <Title className={classes.mainTitle} order={2} c="white">Projects</Title>
            <Button
              className={classes.createButton}
              onClick={() => navigate(routes.projectCreate)}
            >
              <FontAwesomeIcon icon={faPlus} />
              <Space w={8} />
              New Project
            </Button>
          </Flex>

          <Space h="xl" />

          <Flex wrap="wrap" gap="xl" justify="center" style={{ padding: "3vh" }}>
            {projects?.map((project) => (
              <Box key={project.id} style={{ width: 360 }}>
                <Card className={classes.glassCard} padding="xl" radius="lg">
                  <Card.Section inheritPadding py="sm">
                    <Title order={3} className={classes.cardTitle}>
                      <Link
                        to={routes.projectTasks.replace(":id", `${project.id}`)}
                        style={{ textDecoration: "none", color: "inherit" }}
                      >
                        {project.name}
                      </Link>
                    </Title>
                  </Card.Section>
                  <Space h="sm" />
                  <Text size="md" c="gray.4" style={{align: "left"}}>
                    {project.description}
                  </Text>
                  <Space h="sm" />
                  <Text size="sm" c="gray.5">
                    Created: {new Date(project.createDate).toLocaleString(undefined, {
                      year: "numeric",
                      month: "2-digit",
                      day: "2-digit",
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    }).replace(",", "")}
                  </Text>
                  <Text size="sm" c="gray.5">
                    Updated: {new Date(project.updateDate).toLocaleString(undefined, {
                      year: "numeric",
                      month: "2-digit",
                      day: "2-digit",
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    }).replace(",", "")}
                  </Text>
                  <Space h="md" />
                  <Flex justify="space-between">
                    <Button
                      size="sm"
                      variant="light"
                      onClick={() =>
                        navigate(routes.projectUpdate.replace(":id", `${project.id}`))
                      }
                    >
                      <FontAwesomeIcon icon={faPencil} />
                      <Space w={5} />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      color="red"
                      variant="light"
                      onClick={() => navigate(`/projects/${project.id}/delete`)}
                    >
                      <FontAwesomeIcon icon={faTrash} />
                      <Space w={5} />
                      Delete
                    </Button>
                  </Flex>
                </Card>
              </Box>
            ))}
          </Flex>
        </Box>
      </Container>
    </div>
  );
};

const useStyles = createStyles((theme) => ({
  homePageContainer: {
    height: '100vh',
    backgroundColor: "#1d2127",
    fontFamily: "'Montserrat', sans-serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  centeredContent: {
    position: "absolute",
    top: "61%",
    transform: "translate(-50%, -50%)",
    display: "flex",
    backgroundColor: "#252930",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "2rem",
    width: "95vw",
    height: "95vh",
    borderRadius: "30px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
    padding: "3rem",
    zIndex: 10,
    overflowY: "auto",
  },
  mainTitle: {
    fontSize: "2rem",
    fontWeight: 900,
    textAlign: "center",
    color: "#d1d7eo",
    fontFamily: "'Nunito', sans-serif",
  },
  createButton: {
    borderRadius: "30px",
    fontWeight: "normal",
    backgroundColor: "#b20030",
    "&:hover": {
      backgroundColor: "#0052CC",
    },
  },
  glassCard: {
    background: "rgba(29, 33, 39, 0.9)",
    borderRadius: "16px",
    boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
    backdropFilter: "blur(6.7px)",
    WebkitBackdropFilter: "blur(6.7px)",
    border: "1px solid rgba(29, 33, 39, 0.42)",
  },
  cardTitle: {
    fontSize: "1.4rem",
    fontWeight: 600,
    color: "white",
    textAlign: "left",
  },
}));