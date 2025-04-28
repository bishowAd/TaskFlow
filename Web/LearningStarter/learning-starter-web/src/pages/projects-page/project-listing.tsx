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
    <Container>
      <Flex direction="row" justify="space-between">
        <Box h={20}>
          <Title order={2}>Projects</Title>
        </Box>
        <Button
          onClick={() => {
            navigate(routes.projectCreate);
          }}
        >
          <FontAwesomeIcon icon={faPlus} />
          <Space w={8} />
          New Project
        </Button>
      </Flex>
      <Space h="md" />
      <Flex wrap="wrap" gap="md" justify="flex-start">
        {projects?.map((project) => (
          <Box key={project.id} style={{ width: 300 }}>
            <Card shadow="sm" padding="lg" radius="md" withBorder>
              <Card.Section withBorder inheritPadding py="xs">
                <Title order={4}>
                  <Link
                    to={routes.projectTasks.replace(":id", `${project.id}`)}
                    style={{ textDecoration: "none" }}
                  >
                    {project.name}
                  </Link>
                </Title>
              </Card.Section>
              <Space h="sm" />
              <Text size="sm" c="dimmed">
                {project.description}
              </Text>
              <Space h="sm" />
              <Text size="xs">
                Created:{" "}
                {new Date(project.createDate)
                  .toLocaleString(undefined, {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })
                  .replace(",", "")}
              </Text>
              <Text size="xs">
                Updated:{" "}
                {new Date(project.updateDate)
                  .toLocaleString(undefined, {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })
                  .replace(",", "")}
              </Text>
              <Space h="sm" />
              <Flex justify="space-between">
                <Button
                  size="xs"
                  variant="light"
                  onClick={() =>
                    navigate(
                      routes.projectUpdate.replace(":id", `${project.id}`)
                    )
                  }
                >
                  <FontAwesomeIcon icon={faPencil} />
                  <Space w={5} />
                  Edit
                </Button>
                <Button
                  size="xs"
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
    </Container>
  );
};

const useStyles = createStyles(() => {
  return {
    iconButton: {
      cursor: "pointer",
    },
  };
});
