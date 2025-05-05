import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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
} from "@mantine/core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import api from "../../config/axios";

interface ProjectFormData {
  name: string;
  description: string;
  isCompleted: boolean;
  startDate: string;
  endDate: string;
}

const limit = 6;

export const ProjectListing = () => {
  const [page, setPage] = useState<number>(1);
  const [allProjects, setAllProjects] = useState<ProjectGetDto[]>([]);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [deletingProjectId, setDeletingProjectId] = useState<number | null>(null);
  const [formData, setFormData] = useState<ProjectFormData>({
    name: "",
    description: "",
    isCompleted: false,
    startDate: "",
    endDate: "",
  });

  const navigate = useNavigate();
  const paginatedProjects = allProjects.slice((page - 1) * limit, page * limit);

  useEffect(() => {
    fetchProjects();
  }, []);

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
    <Container>
      <Flex justify="space-between" align="center">
        <Title>Projects</Title>
        <Button onClick={() => navigate(routes.projectCreate)}>
          <FontAwesomeIcon icon={faPlus} /> <Space w="sm" /> New Project
        </Button>
      </Flex>
      <Space h="md" />
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
        {paginatedProjects.map((p) => renderProjectCard(p))}
      </SimpleGrid>

      <Space h="lg" />
      <Flex justify="center" mt="md" pb={40}>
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
          <Button variant="outline" onClick={() => setDeletingProjectId(null)} mr="sm">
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
  );
};
