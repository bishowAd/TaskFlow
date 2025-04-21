import { Box, Button, Container, Flex, Space, Table, Title } from "@mantine/core";
import { showNotification } from "@mantine/notifications";
import { useEffect, useState } from "react";
import api from "../../config/axios";
import { ApiResponse, ProjectGetDto } from "../../constants/types";
import { useNavigate } from "react-router-dom";
import { routes } from "../../routes";
import { createStyles } from "@mantine/emotion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import dayjs from 'dayjs';


export const ProjectListing = () => {
  const [projects, setprojects] = useState<ProjectGetDto[]>();
  const navigate = useNavigate();
  const { classes } = useStyles();

  useEffect(() => {
    fetchProjects();

    async function fetchProjects() {
      const response = await api.get<ApiResponse<ProjectGetDto[]>>(
        "/api/projects"
      );
      console.log("response", response.data.data);

      if (response.data.hasErrors) {
        showNotification({ message: "Error fetching projects." });
      }
      if (response.data.data) {
        setprojects(response.data.data);
      }
    }
  }, []);
  return (
    <Container>
      <Flex direction="row" justify="space-between">
      <Box h={20}>
        <Title order={2}>Projects</Title>
      </Box> 
      <Button onClick={() => {navigate(routes.projectCreate)}}>
        <FontAwesomeIcon icon={faPlus}/><Space w={8} />
      New Project
      </Button>
      </Flex>
      <Space h="md" />
      {projects && (
        <Table
          style={{
            width: "100%",
            border: "1px solid #e0e0e0",
            borderCollapse: "separate",
            borderRadius: "10px",
            overflow: "hidden",
            boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
            fontFamily: "Arial, sans-serif",
          }}
        >
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Name</Table.Th>
              <Table.Th>Description</Table.Th>
              <Table.Th>Created Date</Table.Th>
              <Table.Th>Updated Date</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <tbody>
            {projects.map((project) => {
              function deleteProject(id: number): void {
                throw new Error("Function not implemented.");
              }

              return (
                <Table.Tr key={project.id}>
                  <Table.Td>{project.name}</Table.Td>
                  <Table.Td>{project.description}</Table.Td>
                  <Table.Td>{dayjs(project.createDate).format('YYYY-MM-DD HH:mm')}</Table.Td>
                  <Table.Td>{dayjs(project.updateDate).format('YYYY-MM-DD HH:mm')}</Table.Td>
                    <Table.Td>
                    <FontAwesomeIcon
                      icon={faPencil}
                      onClick={() => {
                        navigate(
                            routes.projectUpdate.replace(":id", `${project.id}`)
                        );
                      }}
                    />
                  </Table.Td>
                  <Table.Td>
                  <FontAwesomeIcon
                  icon={faTrash}
                  onClick={() => { navigate(`/projects/${project.id}/delete`);
                  }}
                  />
                    </Table.Td>
                  </Table.Tr>
              );
            })}
          </tbody>
        </Table>
      )}
    </Container>
  );
};
const useStyles = createStyles(() => {
  return {
    iconButton: {
      cursor: "pointer",
    },
  };
});
