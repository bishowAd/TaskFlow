import {
  Box,
  Button,
  Card,
  Container,
  Flex,
  Space,
  Text,
  Title,
} from "@mantine/core";
import { showNotification } from "@mantine/notifications";
import { useEffect, useState } from "react";
import api from "../../config/axios";
import { ApiResponse, ProjectGetDto } from "../../constants/types";
import { Link, useNavigate } from "react-router-dom";
import { routes } from "../../routes";
import { createStyles } from "@mantine/emotion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { AppFooter } from "../../components/footer/footer";
import { useDisclosure } from "@mantine/hooks";
import { DeleteProjectModal } from "../../components/modals/ProjectDeleteModal";

export const ProjectListing = () => {
  const [projects, setprojects] = useState<ProjectGetDto[]>();
  const navigate = useNavigate();
  const { classes } = useStyles();
  const [deleteModalOpened, { open: openDeleteModal, close: closeDeleteModal }] = useDisclosure(false);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  useEffect(() => {
    fetchProjects();

    async function fetchProjects() {
      const response = await api.get<ApiResponse<ProjectGetDto[]>>(
        "/api/projects"
      );
      if (response.data.hasErrors) {
        showNotification({ message: "Error fetching projects." });
      }
      if (response.data.data) {
        setprojects(response.data.data);
      }
    }
  }, []);

  return (

    <><div className={classes.homePageContainer}>
      <Box className={classes.centeredContent}>
        <Flex direction="row" justify="space-between" style={{ width: "100%" }}>
          <Title className={classes.mainTitle} order={2} c="white">Projects</Title>
          <Button
            className={classes.createButton}
            onClick={() => navigate(routes.projectCreate)}
          >
            <FontAwesomeIcon icon={faPlus} />
            <Space w={8} />
            New Project
          </Button>
        </Flex>

        <Space h="xl" />

        <Flex wrap="wrap" gap="xl" justify="space-around" style={{ padding: "3vh" }}>

          {projects?.map((project) => (
            <Box key={project.id} style={{ width: 360 }}>
              <Card className={classes.glassCard} padding="lg" radius="lg" withBorder>
                <Card.Section inheritPadding py="sm">
                  <Title order={3} className={classes.cardTitle}>
                    <Link
                      to={routes.projectTasks.replace(":id", `${project.id}`)}
                      style={{ textDecoration: "none", color: "inherit" }}
                    >
                      {project.name}
                    </Link>
                  </Title>
                </Card.Section>

                <Text size="sm" c="gray.4" className={classes.projectDescription}>
                  {project.description}
                </Text>

                <Space h="sm" />
                <Box className={classes.projectMeta}>
                  <Text size="xs" c="gray.5">
                    🗓️ Created: {new Date(project.createDate).toLocaleDateString()}
                  </Text>
                  <Text size="xs" c="gray.5">
                    🔄 Updated: {new Date(project.updateDate).toLocaleDateString()}
                  </Text>
                </Box>

                <Space h="md" />
                <Flex justify="space-around">
                  <Button
                    size="xs"
                    className={classes.editButton}
                    onClick={() => navigate(routes.projectUpdate.replace(":id", `${project.id}`))}
                  >
                    <FontAwesomeIcon icon={faPencil} />
                    <Space w={6} />
                    Edit
                  </Button>

                  <Button
  size="xs"
  className={classes.deleteButton}
  onClick={() => {
    setSelectedProjectId(project.id); // <--- ensure this is set
    openDeleteModal();
  }}
>
  <FontAwesomeIcon icon={faTrash} />
  <Space w={6} />
  Delete
</Button>

{selectedProjectId !== null && (
  <DeleteProjectModal
    opened={deleteModalOpened}
    onClose={closeDeleteModal}
    projectId={selectedProjectId}
  />
)}
                </Flex>
              </Card>
            </Box>

          ))}
        </Flex>
      </Box>

    </div><AppFooter></AppFooter>
      </>


  );


};



const useStyles = createStyles((theme) => ({
  homePageContainer: {
    minHeight: '100vh',
    backgroundColor: "#1d2127",
    fontFamily: "'Montserrat', sans-serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "4rem 0",
    width: "100%"
  },
  centeredContent: {
    width: "100%",
    maxWidth: "95vw",
    height: "100%",
    minHeight: "80vh",
    backgroundColor: "#252930",
    borderRadius: "30px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
    padding: "3rem",
    fontFamily: "'Nunito', sans-serif",
    overflowY: "auto",

  },
  mainTitle: {
    fontSize: "2rem",
    fontWeight: 800,
    color: "#ffffff",
    fontFamily: "'Montserrat', sans-serif",
  },
  createButton: {
    borderRadius: "30px",
    fontWeight: "normal",
    backgroundColor: "#b20030",
    color: "white",
    "&:hover": {
      backgroundColor: "#8f0026",
    },
  },
  // editButton: {
  //   borderRadius: "20px",
  //   fontWeight: "500",
  //   backgroundColor: "#0052CC",
  //   color: "white",
  //   "&:hover": {
  //     backgroundColor: "#003ea1",
  //   },
  // },
  // deleteButton: {
  //   borderRadius: "20px",
  //   fontWeight: "500",
  //   backgroundColor: "#8b0000",
  //   color: "white",
  //   "&:hover": {
  //     backgroundColor: "#a10000",
  //   },
  // },
  // glassCard: {
  //   background: "rgba(29, 33, 39, 0.9)",
  //   borderRadius: "16px",
  //   boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
  //   backdropFilter: "blur(6.7px)",
  //   WebkitBackdropFilter: "blur(6.7px)",
  //   border: "1px solid rgba(255, 255, 255, 0.1)",
  //   color: "white",
  // },
  cardTitle: {
    fontSize: "1.3rem",
    fontWeight: 700,
    color: "white",
    textAlign: "left",
  },

  cardGrid: {
    padding: "3vh",
    width: "100%",
    display: "flex",
    flexWrap: "wrap",
    gap: "2rem",
    justifyContent: "space-around",
  },
  projectDescription: {
    marginTop: theme.spacing.xs,
    fontSize: "0.9rem",
    lineHeight: 1.4,
    color: "#bbbfc5",
  },

  projectMeta: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
    paddingTop: theme.spacing.xs,
    fontSize: "0.75rem",
    color: "#888",
  },

  editButton: {
    height: "100%",
    borderRadius: "5px",
    fontWeight: "300",
    padding: "1vh",
    width: "100%",
    maxWidth: "13vw",
    fontSize: "0.9rem",
    backgroundColor: "#0052CC",
    color: "white",
    "&:hover": {
      backgroundColor: "#003ea1",
    },
  },

  deleteButton: {
    borderRadius: "5px",
    marginLeft: "1vw",
    fontWeight: "300",
    fontSize: "0.9rem",
    height: "100%",
    padding: "1vh",
    width: "100%",
    maxWidth: "8vw",
    backgroundColor: "#b20030",
    color: "white",
    "&:hover": {
      backgroundColor: "#8f0026",
    },
  },

  glassCard: {
    background: "rgba(29, 33, 39, 0.95)",
    borderRadius: "16px",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.3)",
    backdropFilter: "blur(7px)",
    WebkitBackdropFilter: "blur(7px)",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    color: "white",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    "&:hover": {
      transform: "translateY(-5px)",
      boxShadow: "0 12px 30px rgba(0, 0, 0, 0.4)",
    },
  },

}));
