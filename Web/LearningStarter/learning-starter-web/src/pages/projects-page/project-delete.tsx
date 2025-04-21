import { showNotification } from "@mantine/notifications";
import { useEffect, useState } from "react";
import api from "../../config/axios";
import { ApiResponse, ProjectGetDto } from "../../constants/types";
import { useParams, useNavigate } from "react-router-dom";
import { routes } from "../../routes";
import { Container, Title, Group, Button, Text } from "@mantine/core";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';

export const ProjectDelete = () => {
  const [project, setProject] = useState<ProjectGetDto | null>(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProject() {
      try {
        const response = await api.get<ApiResponse<ProjectGetDto>>(
          `/api/projects/${id}`
        );
        if (response.data.hasErrors || !response.data.data) {
          showNotification({ message: "Error loading project.", color: "red" });
          return;
        }
        setProject(response.data.data);
      } catch (error) {
        showNotification({ message: "Failed to load project.", color: "red" });
      }
    }
    fetchProject();
  }, [id]);

  const handleDelete = async () => {
    try {
      const response = await api.delete<ApiResponse<boolean>>(
        `/api/projects/${id}`
      );
      if (response.data.hasErrors) {
        showNotification({
          message: "Error deleting project.",
          color: "red",
        });
        return;
      }

      if (response.data.data) {
        showNotification({
          message: "Project deleted successfully!",
          color: "green",
        });
        navigate(routes.projectListing);
      } else {
        showNotification({
          message: "Failed to delete project.",
          color: "red",
        });
      }
    } catch (error) {
      showNotification({
        message: "An error occurred while deleting the project.",
        color: "red",
      });
    }
  };

  const handleCancel = () => {
    navigate(routes.projectListing);
  };

  return (
    <Container>
      <Title order={2}>Delete Project</Title>

      {project && (
        <>
          <Text>
            Are you sure you want to delete the project:{" "}
            <strong>{project.name}</strong>?
          </Text>
          <Group mt="lg">
            <Button color="red" onClick={handleDelete}>
              <FontAwesomeIcon icon={faTrash} style={{ marginRight: '8px' }} />
              Yes, Delete
            </Button>
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
          </Group>
        </>
      )}
    </Container>
  );
};
