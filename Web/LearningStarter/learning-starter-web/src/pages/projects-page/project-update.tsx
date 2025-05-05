import { Box, Button, Card, Container, Flex, Space, TextInput, Title, Switch } from "@mantine/core";
import { useEffect, useState } from "react";
import { ApiResponse, ProjectCreateUpdateDto, ProjectGetDto } from "../../constants/types";
import api from "../../config/axios";
import { useNavigate, useParams } from "react-router-dom";
import { showNotification } from "@mantine/notifications";
import { useForm } from "@mantine/form";
import { routes } from "../../routes";

const formatDateForInput = (dateString: string) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toISOString().split("T")[0];
};

export const ProjectUpdate = () => {
  const [project, setProject] = useState<ProjectGetDto>();
  const navigate = useNavigate();
  const { id } = useParams();

  const mantineForm = useForm<ProjectCreateUpdateDto>({
    initialValues: {
      name: "",
      description: "",
      createDate: new Date().toISOString(),
      updateDate: new Date().toISOString(),
      endDate: "",
      isCompleted: false,
    },
  });

  useEffect(() => {
    async function fetchProject() {
      const response = await api.get<ApiResponse<ProjectGetDto>>(`/api/projects/${id}`);
      if (response.data.hasErrors) {
        showNotification({ message: "Error finding project", color: "red" });
        return;
      }
      if (response.data.data) {
        setProject(response.data.data);
        mantineForm.setValues(response.data.data);
        mantineForm.resetDirty();
      }
    }

    fetchProject();
  }, [id]);

  const submitProject = async (values: ProjectCreateUpdateDto) => {
    if (values.endDate) {
      values.endDate = new Date(values.endDate).toISOString();
    }

    values.updateDate = new Date().toISOString();

    const response = await api.put<ApiResponse<ProjectGetDto>>(`/api/projects/${id}`, values);

    if (response.data.hasErrors) {
      showNotification({ message: "Error updating project", color: "red" });
    } else {
      showNotification({ message: "Project Successfully Updated", color: "green" });
      navigate(routes.projectListing);
    }
  };

  return (
    <Container>
      {project && (
        <form onSubmit={mantineForm.onSubmit(submitProject)}>
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Title order={3} mb="md">Update your Project</Title>

            <TextInput
              {...mantineForm.getInputProps("name")}
              label="Name"
              withAsterisk
            />

            <TextInput
              {...mantineForm.getInputProps("description")}
              label="Description"
              withAsterisk
            />

            <label style={{ display: "block", marginBottom: "0.5rem" }}>Created Date</label>
            <input
              type="date"
              value={formatDateForInput(mantineForm.values.createDate)}
              disabled
              style={{ width: "100%", padding: "0.5rem", marginBottom: "1rem" }}
            />

            <label style={{ display: "block", marginBottom: "0.5rem" }}>Due Date</label>
            <input
              type="date"
              value={formatDateForInput(mantineForm.values.endDate)}
              onChange={(e) => {
                const inputDate = e.currentTarget.value;
                mantineForm.setFieldValue("endDate", inputDate);
              }}
              style={{ width: "100%", padding: "0.5rem", marginBottom: "1rem" }}
            />

            <label style={{ display: "block", marginBottom: "0.5rem" }}>Last Updated</label>
            <input
              type="date"
              value={formatDateForInput(mantineForm.values.updateDate)}
              disabled
              style={{ width: "100%", padding: "0.5rem", marginBottom: "1rem" }}
            />

            <Space h="md" />

            <Switch
              label="Completed"
              checked={mantineForm.values.isCompleted}
              onChange={(event) =>
                mantineForm.setFieldValue("isCompleted", event.currentTarget.checked)
              }
            />

            <Space h={18} />

            <Flex direction={"row"}>
              <Button type="submit">Submit</Button>
              <Space w={8} />
              <Button
                type="button"
                onClick={() => navigate(routes.projectListing)}
                variant="outline"
              >
                Cancel
              </Button>
            </Flex>
          </Card>
        </form>
      )}
    </Container>
  );
};
