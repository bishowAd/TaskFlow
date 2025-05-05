import { useForm } from "@mantine/form";
import { ApiResponse, ProjectCreateUpdateDto, ProjectGetDto } from "../../constants/types";
import { Button, Card, Container, Flex, Space, TextInput, Title } from "@mantine/core";
import { routes } from "../../routes";
import { useNavigate } from "react-router-dom";
import api from "../../config/axios";
import { showNotification } from "@mantine/notifications";
import { createStyles } from "@mantine/emotion";
import { AppFooter } from "../../components/footer/footer";

const useStyles = createStyles((theme) => ({
  pageContainer: {
    minHeight: "100vh",
    backgroundColor: "#1d2127",
    fontFamily: "'Montserrat', sans-serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "4rem 1rem",
  },
  card: {
    background: "rgba(29, 33, 39, 0.95)",
    borderRadius: "20px",
    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.4)",
    backdropFilter: "blur(6px)",
    WebkitBackdropFilter: "blur(6px)",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    color: "white",
    width: "100%",
    maxWidth: "600px",
    padding: "2rem",
  },
  title: {
    fontSize: "1.8rem",
    fontWeight: 800,
    marginBottom: "1rem",
    fontFamily: "'Montserrat', sans-serif",
    color: "#ffffff",
  },
  input: {
    marginBottom: "1rem",
    label: {
      color: "#ccc",
    },
    input: {
      backgroundColor: "#2f343c",
      color: "white",
      borderColor: "#444",
    },
  },
  submitButton: {
    backgroundColor: "#b20030",
    borderRadius: "30px",
    fontWeight: 600,
    "&:hover": {
      backgroundColor: "#8f0026",
    },
  },
  cancelButton: {
    borderRadius: "30px",
    fontWeight: 500,
    backgroundColor: "#333",
    color: "#ccc",
    "&:hover": {
      backgroundColor: "#444",
      color: "#fff",
    },
  },
  splitContainer: {
    width: "100%",
    maxWidth: "1200px",
    minHeight: "80vh",
    display: "flex",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.4)",
    backgroundColor: "#1d2127",
  },
  leftPane: {
    width: "50%",
    backgroundColor: "transparent",
    padding: "2rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  rightPane: {
    width: "50%",
    height: " 100%",
    maxHeight: "31vh",
    backgroundColor: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    maxWidth: "100%",
    maxHeight: "100%",
    objectFit: "fill",
  },
}));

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
