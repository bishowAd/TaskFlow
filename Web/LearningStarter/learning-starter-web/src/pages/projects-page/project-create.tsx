import { useForm } from "@mantine/form";
import { ApiResponse, ProjectCreateUpdateDto, ProjectGetDto } from "../../constants/types";
import { Button, Card, Container, Flex, Space, TextInput, Title } from "@mantine/core";
import { DateInput, } from "@mantine/dates";
import { routes } from "../../routes";
import { useNavigate } from "react-router-dom";
import api from "../../config/axios";
import { showNotification } from "@mantine/notifications";

export const ProjectCreate = () => {
    const navigate = useNavigate();
    const mantineForm = useForm<ProjectCreateUpdateDto>({
        initialValues: {
            name: "",
            description: "",
            createDate: new Date().toISOString(),
            updateDate: ""
        }
    })
    const submitProject = async (values: ProjectCreateUpdateDto) =>{
        const response = await api.post<ApiResponse<ProjectGetDto>>("/api/projects", values);
        
        if (response.data.hasErrors){
                    showNotification({message: "Error Creating project", color: "red" })
                }
                
                if (response.data.data) {
                    showNotification({message: "Project Successfully Created", color: "green" })
                    navigate(routes.projectListing);
                }
    }

    return (
        <form onSubmit={mantineForm.onSubmit(submitProject)}>
        <Container size="sm">
         <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Title order={3} mb="md">
        Create New Project
      </Title>

      <TextInput
        {...mantineForm.getInputProps("name")}
        label="Project Name"
        placeholder="Enter project name"
        withAsterisk
        mb="sm"
      />

        <TextInput
        {...mantineForm.getInputProps("description")}
        label="Description"
        placeholder="Enter description"
        withAsterisk
        mb="sm"
        />

         <DateInput
          value={
          mantineForm.values.createDate
            ? new Date(mantineForm.values.createDate)
            : new Date()
        }
           label="Created Date"
         disabled
         valueFormat="YYYY-MM-DD hh:mm A"
         mb="md"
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