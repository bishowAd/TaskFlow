import { Box, Button, Card, Container, Flex, Space, TextInput, Title } from "@mantine/core";
import { useEffect, useState } from "react";
import { ApiResponse, ProjectCreateUpdateDto, ProjectGetDto } from "../../constants/types";
import api from "../../config/axios";
import { useNavigate, useParams } from "react-router-dom";
import { showNotification } from "@mantine/notifications";
import { FormErrors, useForm } from "@mantine/form";
import { routes } from "../../routes";
import { DateInput } from '@mantine/dates';

const formatDateForInput = (dateString: string) => {
  const date = new Date(dateString);
  return date.toISOString().split("T")[0];
};

export const ProjectUpdate = () => {
    const [project, setproject] = useState<ProjectGetDto>();
    const navigate = useNavigate();
    const { id } = useParams();

    const mantineForm = useForm<ProjectCreateUpdateDto>({
        initialValues: project || {
            name: "",
            description: "",
            createDate: new Date().toISOString(),
            updateDate: new Date().toISOString(),
            endDate: "",
            isCompleted: false
        }
    });

    useEffect(() => {
        fetchProject();

        async function fetchProject() {
            const response = await api.get<ApiResponse<ProjectGetDto>>(`/api/projects/${id}`);

            if (response.data.hasErrors) {
                showNotification({ message: "Error finding project", color: "red" });
            }

            if (response.data.data) {
                setproject(response.data.data);
                mantineForm.setValues(response.data.data);
                mantineForm.resetDirty();
                console.log('projectId', response.data.data);
            }
        }
    }, [id]);

    const submitProject = async (values: ProjectCreateUpdateDto) => {
        const response = await api.put<ApiResponse<ProjectGetDto>>(`/api/projects/${id}`, values);
        if (response.data.hasErrors) {
            showNotification({ message: "Error updating project", color: "red" });
        }

        if (response.data.data) {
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
                            onChange={(e) =>
                                mantineForm.setFieldValue("createDate", new Date(e.target.value).toISOString())
                            }
                            style={{ width: "100%", padding: "0.5rem", marginBottom: "1rem" }}
                            disabled
                        />

                        <label style={{ display: "block", marginBottom: "0.5rem" }}>Due Date</label>
                        <input
                            type="date"
                            value={mantineForm.values.endDate ? formatDateForInput(mantineForm.values.endDate) : ""}
                            onChange={(e) =>
                                mantineForm.setFieldValue("endDate", e.target.value ? new Date(e.target.value).toISOString() : "")
                            }
                            style={{ width: "100%", padding: "0.5rem", marginBottom: "1rem" }}
                        />

                        <label style={{ display: "block", marginBottom: "0.5rem" }}>Last Updated</label>
                        <input
                            type="date"
                            value={formatDateForInput(mantineForm.values.updateDate)}
                            onChange={(e) =>
                                mantineForm.setFieldValue("updateDate", new Date(e.target.value).toISOString())
                            }
                            style={{ width: "100%", padding: "0.5rem", marginBottom: "1rem" }}
                            disabled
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
