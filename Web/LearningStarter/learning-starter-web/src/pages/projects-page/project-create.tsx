import { useForm } from "@mantine/form";
import { ApiResponse, ProjectCreateUpdateDto, ProjectGetDto } from "../../constants/types";
import { Button, Card, Container, Flex, Space, TextInput, Title } from "@mantine/core";
import { routes } from "../../routes";
import { useNavigate } from "react-router-dom";
import api from "../../config/axios";
import { showNotification } from "@mantine/notifications";

const formatDateForInput = (dateString: string) => {
  const date = new Date(dateString);
  const localDate = new Date(date.toLocaleString());
  return localDate.toISOString().slice(0, 10);
};

export const ProjectCreate = () => {
  const navigate = useNavigate();
  const mantineForm = useForm<ProjectCreateUpdateDto>({
    initialValues: {
      name: "",
      description: "",
      createDate: new Date().toISOString(),
      updateDate: "",
      endDate: "",
      isCompleted: false
    }
  });

  const submitProject = async (values: ProjectCreateUpdateDto) => {
    try {
      const response = await api.post<ApiResponse<ProjectGetDto>>("/api/projects", values);
      if (response.data.hasErrors) {
        showNotification({ message: "Error Creating project", color: "red" });
      } else if (response.data.data) {
        showNotification({ message: "Project Successfully Created", color: "green" });
        navigate(routes.projectListing);
      }
    } catch (error) {
      console.error("API error:", error);
      showNotification({ message: "An error occurred while creating the project.", color: "red" });
    }
  };

  return (
    <form onSubmit={mantineForm.onSubmit(submitProject)}>
      <Container size="sm">
        <Card
          shadow="md"
          padding="lg"
          radius="md"
          withBorder
          style={{ boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)" }}
        >
          <Title order={3} mb="md">Create New Project</Title>

          <TextInput
            {...mantineForm.getInputProps("name")}
            label="Project Name"
            placeholder="Enter project name"
            withAsterisk
            mb="sm"
            style={{ boxShadow: "0 2px 4px rgba(0,0,0,0.08)" }}
          />

          <TextInput
            {...mantineForm.getInputProps("description")}
            label="Description"
            placeholder="Enter description"
            withAsterisk
            mb="sm"
            style={{ boxShadow: "0 2px 4px rgba(0,0,0,0.08)" }}
          />

          <label style={{ display: "block", marginBottom: "0.5rem" }}>Created Date</label>
          <input
            type="date"
            value={formatDateForInput(mantineForm.values.createDate)}
            onChange={(e) =>
              mantineForm.setFieldValue("createDate", new Date(e.target.value).toISOString())
            }
            disabled
            style={{
              width: "100%",
              padding: "0.5rem",
              marginBottom: "1rem",
              boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
              borderRadius: "4px",
              border: "1px solid #ccc"
            }}
          />

          <label style={{ display: "block", marginBottom: "0.5rem" }}>Due Date</label>
          <input
            type="date"
            value={mantineForm.values.endDate ? mantineForm.values.endDate.slice(0, 10) : ""}
            onChange={(e) =>
              mantineForm.setFieldValue("endDate", e.target.value ? new Date(e.target.value).toISOString() : "")
            }
            style={{
              width: "100%",
              padding: "0.5rem",
              marginBottom: "1rem",
              boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
              borderRadius: "4px",
              border: "1px solid #ccc"
            }}
          />

          <Flex justify="flex-end" mt="md">
            <Button type="submit">Submit</Button>
            <Space w="sm" />
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(routes.projectListing)}
            >
              Cancel
            </Button>
          </Flex>
        </Card>
      </Container>
    </form>
  );
};
