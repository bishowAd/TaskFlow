// components/modals/DeleteProjectModal.tsx
import {
    Modal,
    Button,
    Text,
    Group,
    Space,
  } from "@mantine/core";
  import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
  import { faTrash } from "@fortawesome/free-solid-svg-icons";
  import { showNotification } from "@mantine/notifications";
  import { useState, useEffect } from "react";
  import api from "../../config/axios";
  import { ApiResponse, ProjectGetDto } from "../../constants/types";
  
  interface DeleteProjectModalProps {
    opened: boolean;
    onClose: () => void;
    projectId: number;
  }
  
  export const DeleteProjectModal = ({
    opened,
    onClose,
    projectId,
  }: DeleteProjectModalProps) => {
    const [project, setProject] = useState<ProjectGetDto | null>(null);
  
    useEffect(() => {
      if (opened && projectId) {
        api
          .get<ApiResponse<ProjectGetDto>>(`/api/projects/${projectId}`)
          .then((response) => {
            if (!response.data.hasErrors && response.data.data) {
              setProject(response.data.data);
            }
          })
          .catch(() => {
            showNotification({
              message: "Error loading project details.",
              color: "red",
            });
          });
      }
    }, [opened, projectId]);
  
    const handleDelete = async () => {
      try {
        const response = await api.delete<ApiResponse<boolean>>(
          `/api/projects/${projectId}`
        );
        if (response.data.hasErrors || !response.data.data) {
          showNotification({
            message: "Error deleting project.",
            color: "red",
          });
          return;
        }
  
        showNotification({
          message: "Project deleted successfully!",
          color: "green",
        });
  
        onClose(); // Close modal
        window.location.reload(); // 🔁 Optionally refresh or update state
      } catch (error) {
        showNotification({
          message: "An error occurred while deleting the project.",
          color: "red",
        });
      }
    };
  
    return (
      <Modal
        opened={opened}
        onClose={onClose}
        title="Delete Project"
        centered
        size="lg"
      >
        {project ? (
          <>
            <Text mb="sm">
              Are you sure you want to delete the project:{" "}
              <strong>{project.name}</strong>?
            </Text>
            <Group mt="lg">
              <Button color="red" onClick={handleDelete}>
                <FontAwesomeIcon icon={faTrash} style={{ marginRight: "8px" }} />
                Yes, Delete
              </Button>
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
            </Group>
          </>
        ) : (
          <Text>Loading project details...</Text>
        )}
      </Modal>
    );
  };
  