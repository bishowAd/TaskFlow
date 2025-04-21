import { useForm } from "@mantine/form";
import { ApiResponse, ProjectCreateUpdateDto, ProjectGetDto } from "../../constants/types";
import { Button, Container, Flex, Space, TextInput } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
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
                    showNotification({message: "Error updating project", color: "red" })
                }
                
                if (response.data.data) {
                    showNotification({message: "Project Successfully Created", color: "green" })
                    navigate(routes.projectListing);
                }
    }

    return (<Container>
        <form onSubmit={mantineForm.onSubmit(submitProject)}>
              <TextInput {...mantineForm.getInputProps("name")}  
                        label = "Name"
                        withAsterisk
                        />
                         <TextInput {...mantineForm.getInputProps("description")}  
                        label = "Description"
                        withAsterisk
                        />
                       <DateTimePicker
                        value={mantineForm.values.createDate ? new Date(mantineForm.values.createDate) : new Date()}
                         label="Created Date"
                         disabled
                        valueFormat="YYYY-MM-DD HH:mm"
                        />
                        <Space h={18}/>
                        <Flex direction={"row"}>
                        <Button type="submit">Submit</Button>
                        <Space w={8} />
                        <Button type="button" onClick={()  => navigate (routes.projectListing)}
                            variant="outline"
                            >Cancel</Button>
                        </Flex>
        </form>
    </Container>

    ) ;
}