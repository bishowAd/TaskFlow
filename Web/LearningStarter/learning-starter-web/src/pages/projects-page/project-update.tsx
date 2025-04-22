import { Box, Button, Card, Container, Flex, Space, TextInput, Title } from "@mantine/core"
import { useEffect, useState } from "react"
import { ApiResponse, ProjectCreateUpdateDto, ProjectGetDto } from "../../constants/types";
import api from "../../config/axios";
import { useNavigate, useParams } from "react-router-dom";
import { showNotification } from "@mantine/notifications";
import { FormErrors, useForm } from "@mantine/form";
import { routes } from "../../routes";
import { DateInput } from '@mantine/dates';

export const ProjectUpdate = () => {
    const [project, setproject] = useState<ProjectGetDto> ();
    const navigate = useNavigate();
    const{id} = useParams();

    const mantineForm = useForm<ProjectCreateUpdateDto>({
        initialValues: project

    })

    useEffect(() => {
        fetchProject();

        async function fetchProject() {
            const response = await api.get<ApiResponse<ProjectGetDto>>(`/api/projects/${id}`)

            if (response.data.hasErrors){
                showNotification({message: "Error finding project", color: "red" })
            }
            
            if (response.data.data) {
                setproject(response.data.data);
                mantineForm.setValues(response.data.data);
                mantineForm.resetDirty(); 
                console.log('projectId', Response)

            }
        }
    },   [id] );
   

    const submitProject = async (values: ProjectCreateUpdateDto) => {
        
        const response = await api.put<ApiResponse<ProjectGetDto>>(`/api/projects/${id}`, values);
        if (response.data.hasErrors){
            showNotification({message: "Error updating project", color: "red" })
        }
        
        if (response.data.data) {
            showNotification({message: "Project Successfully Updated", color: "green" })
            navigate(routes.projectListing);
        }
    }



    return (
       <Container>
        {project && (
        <form onSubmit={mantineForm.onSubmit(submitProject)}>
          <Card shadow="sm" padding="lg" radius="md" withBorder>
                <Title order={3} mb="md">
                  Update your Project
                </Title>
            <TextInput {...mantineForm.getInputProps("name")}  
            label = "Name"
            withAsterisk
            />
             <TextInput {...mantineForm.getInputProps("description")}  
            label = "Description"
            withAsterisk
            />
          <DateInput
            value={mantineForm.values.updateDate ? new Date(mantineForm.values.updateDate) : new Date()}
             label="Last Updated"
             disabled
            valueFormat="YYYY-MM-DD hh:mm A"
            />

            <Space h={18}/>
            <Flex direction={"row"}>
            <Button type="submit">Submit</Button>
            <Space w={8} />
            <Button type="button" onClick={()  => navigate (routes.projectListing)}
                variant="outline"
                >Cancel</Button>
            </Flex>
            </Card>
        </form>
        )}
       </Container>
    );
};
