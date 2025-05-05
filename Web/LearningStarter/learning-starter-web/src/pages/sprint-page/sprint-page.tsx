// Updated SprintPage component with unified UI theme
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { routes } from "../../routes";
import { ApiResponse, SprintGetDto } from "../../constants/types";
import { showNotification } from "@mantine/notifications";
import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Flex,
  Modal,
  Progress,
  SimpleGrid,
  Space,
  Tabs,
  Text,
  TextInput,
  Textarea,
  Title,
  Pagination,
} from "@mantine/core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { createStyles } from "@mantine/emotion";
import api from "../../config/axios";
import { AppFooter } from "../../components/footer/footer";

interface SprintFormData {
  name: string;
  description: string;
  projectId: number;
  startDate: Date;
  endDate: Date;
  isCompleted: boolean;
}

const useStyles = createStyles((theme) => ({
  pageWrapper: {
    backgroundColor: "#1d2127",
    minHeight: "100vh",
    padding: "3rem 1.5rem",
    fontFamily: "'Montserrat', sans-serif",
  },
  card: {
    backgroundColor: "#252930",
    color: "#fff",
    borderRadius: "16px",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.3)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    transition: "transform 0.2s ease",
    "&:hover": {
      transform: "translateY(-5px)",
    },
  },
  buttonPrimary: {
    backgroundColor: "#b20030",
    borderRadius: "30px",
    fontWeight: 600,
    color: "#fff",
    "&:hover": {
      backgroundColor: "#8f0026",
    },
  },
  buttonOutline: {
    borderRadius: "30px",
    fontWeight: 500,
    backgroundColor: "#333",
    color: "#ccc",
    "&:hover": {
      backgroundColor: "#444",
      color: "#fff",
    },
  },
}));

const limit = 6;

export const SprintPage = () => {
  const [page, setPage] = useState<number>(1);
  const [allSprints, setAllSprints] = useState<SprintGetDto[]>([]);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [deletingSprintId, setDeletingSprintId] = useState<number | null>(null);
  const [formData, setFormData] = useState<SprintFormData>({
    name: "",
    description: "",
    projectId: 1,
    startDate: new Date(),
    endDate: new Date(new Date().setDate(new Date().getDate() + 14)),
    isCompleted: false,
  });

  const { classes } = useStyles();
  const navigate = useNavigate();
  const paginatedSprints = allSprints.slice((page - 1) * limit, page * limit);

  useEffect(() => {
    fetchSprints();
  }, []);

  const fetchSprints = async () => {
    try {
      const response = await api.get<ApiResponse<SprintGetDto[]>>(
        "/api/sprints"
      );
      if (response.data.hasErrors) {
        showNotification({ color: "red", message: "Error fetching sprints." });
        return;
      }
      if (response.data.data) setAllSprints(response.data.data);
    } catch (error) {
      showNotification({
        color: "red",
        message: "Failed to connect to server.",
      });
    }
  };

  const handleInputChange = (field: keyof SprintFormData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      if (formData.endDate < formData.startDate) {
        showNotification({
          color: "red",
          message: "End date cannot be before start date.",
        });
        setLoading(false);
        return;
      }
      const response = await api.post<ApiResponse<SprintGetDto>>(
        "/api/sprints",
        formData
      );
      if (response.data.hasErrors) {
        showNotification({ color: "red", message: "Failed to create sprint." });
        setLoading(false);
        return;
      }
      showNotification({
        color: "green",
        message: "Sprint created successfully.",
      });
      setFormData({
        name: "",
        description: "",
        projectId: 1,
        startDate: new Date(),
        endDate: new Date(new Date().setDate(new Date().getDate() + 14)),
        isCompleted: false,
      });
      setIsModalOpen(false);
      fetchSprints();
    } catch (error) {
      showNotification({
        color: "red",
        message: "Failed to connect to server.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await api.delete<ApiResponse<null>>(
        `/api/sprints/${id}`
      );
      if (response.data.hasErrors) {
        showNotification({
          color: "blue",
          message: "Failed to delete sprint.",
        });
        return;
      }
      showNotification({
        color: "blue",
        message: "Sprint deleted successfully.",
      });
      fetchSprints();
    } catch (error) {
      showNotification({
        color: "red",
        message: "Server error while deleting.",
      });
    }
  };

  const formatDateForInput = (date: Date) => date.toISOString().split("T")[0];

  const renderSprintCard = (sprint: SprintGetDto) => {
    const now = new Date();
    const start = new Date(sprint.startDate);
    const end = new Date(sprint.endDate);
    const daysLeft = Math.ceil(
      (end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    );
    const progress = Math.min(
      100,
      Math.max(
        0,
        ((now.getTime() - start.getTime()) /
          (end.getTime() - start.getTime())) *
          100
      )
    );
    let badge = null;
    if (sprint.isCompleted) badge = <Badge color="green">Completed</Badge>;
    else if (now < start) badge = <Badge color="gray">Upcoming</Badge>;
    else if (start <= now && now <= end)
      badge = <Badge color="blue">Ongoing</Badge>;
    else badge = <Badge color="red">Overdue</Badge>;

    return (
      <Card
        key={sprint.id}
        className={classes.card}
        padding="lg"
        radius="lg"
        withBorder
      >
        <Flex justify="space-between" align="center" mb="xs">
          <Title order={4}>
            <Link
              to={routes.sprintTasks.replace(":id", `${sprint.id}`)}
              style={{ textDecoration: "none" }}
            >
              {sprint.name}
            </Link>
          </Title>

          {badge}
        </Flex>
        <Text size="sm" c="gray.3" mb="sm">
          {sprint.description}
        </Text>
        <Text size="xs" c="gray.4">
          <strong>Start:</strong> {start.toLocaleDateString()}
        </Text>
        <Text size="xs" c="gray.4">
          <strong>End:</strong> {end.toLocaleDateString()}
        </Text>
        <Space h="xs" />
        <Progress
          value={progress}
          size="xs"
          color={progress >= 100 ? "red" : "blue"}
          radius="xl"
        />
        <Text size="xs" c="gray.4">
          {progress.toFixed(0)}% of sprint time elapsed
        </Text>
        <Text size="xs" c={daysLeft < 0 ? "red" : "green"}>
          {daysLeft < 0
            ? `${Math.abs(daysLeft)} day${
                Math.abs(daysLeft) === 1 ? "" : "s"
              } overdue`
            : `${daysLeft} day${daysLeft === 1 ? "" : "s"} left`}
        </Text>
        <Space h="sm" />
        <Flex justify="space-between">
          <Button
            size="xs"
            variant="light"
            onClick={() =>
              navigate(routes.sprintUpdate.replace(":id", `${sprint.id}`))
            }
          >
            <FontAwesomeIcon icon={faPencil} /> <Space w={5} /> Edit
          </Button>
          <Button
            size="xs"
            color="red"
            variant="light"
            onClick={() => setDeletingSprintId(sprint.id)}
          >
            <FontAwesomeIcon icon={faTrash} /> <Space w={5} /> Delete
          </Button>
        </Flex>
      </Card>
    );
  };

  return (
    <>
      <Box className={classes.pageWrapper}>
        <Container>
          <Flex justify="space-between" align="center">
            <Title order={2} c="white">
              Sprints
            </Title>
            <Button
              className={classes.buttonPrimary}
              onClick={() => setIsModalOpen(true)}
            >
              <FontAwesomeIcon icon={faPlus} /> <Space w="sm" /> New Sprint
            </Button>
          </Flex>
          <Space h="md" />
          <Tabs defaultValue="all" color="red">
            <Tabs.List>
              <Tabs.Tab value="all">All</Tabs.Tab>
              <Tabs.Tab value="ongoing">Ongoing</Tabs.Tab>
              <Tabs.Tab value="overdue">Overdue</Tabs.Tab>
              <Tabs.Tab value="completed">Completed</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="all" pt="md">
              <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
                {paginatedSprints.map(renderSprintCard)}
              </SimpleGrid>
            </Tabs.Panel>

            <Tabs.Panel value="ongoing" pt="md">
              <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
                {paginatedSprints
                  .filter(
                    (s) =>
                      new Date(s.startDate) <= new Date() &&
                      new Date() <= new Date(s.endDate)
                  )
                  .map(renderSprintCard)}
              </SimpleGrid>
            </Tabs.Panel>

            <Tabs.Panel value="overdue" pt="md">
              <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
                {paginatedSprints
                  .filter((s) => new Date() > new Date(s.endDate))
                  .map(renderSprintCard)}
              </SimpleGrid>
            </Tabs.Panel>

            <Tabs.Panel value="completed" pt="md">
              <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
                {paginatedSprints
                  .filter((s) => s.isCompleted === true)
                  .map(renderSprintCard)}
              </SimpleGrid>
            </Tabs.Panel>
          </Tabs>

          <Flex justify="center" mt="lg">
            <Pagination
              total={Math.ceil(allSprints.length / limit)}
              value={page}
              onChange={setPage}
            />
          </Flex>
        </Container>

        <Modal
          opened={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Create New Sprint"
          size="md"
        >
          <TextInput
            label="Sprint Name"
            placeholder="Enter sprint name"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            required
            mb="md"
          />
          <Textarea
            label="Description"
            placeholder="Enter sprint description"
            value={formData.description}
            onChange={(e) => handleInputChange("description", e.target.value)}
            mb="md"
          />
          <label>Start Date</label>
          <input
            type="date"
            style={{ width: "100%", padding: "0.5rem", borderRadius: "4px" }}
            value={formatDateForInput(formData.startDate)}
            onChange={(e) =>
              handleInputChange("startDate", new Date(e.target.value))
            }
            required
          />
          <Space h="sm" />
          <label>End Date</label>
          <input
            type="date"
            style={{ width: "100%", padding: "0.5rem", borderRadius: "4px" }}
            value={formatDateForInput(formData.endDate)}
            onChange={(e) =>
              handleInputChange("endDate", new Date(e.target.value))
            }
            required
          />
          <Flex justify="flex-end" mt="md">
            <Button
              variant="light"
              onClick={() => setIsModalOpen(false)}
              style={{ marginRight: "0.5rem" }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              loading={loading}
              className={classes.buttonPrimary}
            >
              Create Sprint
            </Button>
          </Flex>
        </Modal>

        <Modal
          opened={deletingSprintId !== null}
          onClose={() => setDeletingSprintId(null)}
          title="Confirm Deletion"
          centered
        >
          <Text>Are you sure you want to delete this sprint?</Text>
          <Space h="md" />
          <Flex justify="flex-end">
            <Button
              variant="light"
              onClick={() => setDeletingSprintId(null)}
              mr="sm"
            >
              Cancel
            </Button>
            <Button
              color="red"
              onClick={() => {
                if (deletingSprintId !== null) {
                  handleDelete(deletingSprintId);
                  setDeletingSprintId(null);
                }
              }}
            >
              Yes, Delete
            </Button>
          </Flex>
        </Modal>
      </Box>
      <AppFooter></AppFooter>
    </>
  );
};
