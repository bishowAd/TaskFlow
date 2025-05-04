import {
    Box,
    Button,
    Card,
    Container,
    Flex,
    Space,
    TextInput,
    Title,
  } from "@mantine/core";
  import { useEffect, useState } from "react";
  import {
    ApiResponse,
    ProjectCreateUpdateDto,
    ProjectGetDto,
  } from "../../constants/types";
  import api from "../../config/axios";
  import { useNavigate, useParams } from "react-router-dom";
  import { showNotification } from "@mantine/notifications";
  import { useForm } from "@mantine/form";
  import { routes } from "../../routes";
  import { DateInput } from "@mantine/dates";
  import { createStyles } from "@mantine/emotion";
  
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
      position: "relative",
      backgroundColor: "#ffffff",
      overflow: "hidden",
    },
    fullImage: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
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
  }));
  
  export const ProjectUpdate = () => {
    const [project, setProject] = useState<ProjectGetDto>();
    const navigate = useNavigate();
    const { id } = useParams();
    const { classes } = useStyles();
  
    const mantineForm = useForm<ProjectCreateUpdateDto>({
      initialValues: {
        name: "",
        description: "",
        createDate: "",
        updateDate: new Date().toISOString(),
      },
    });
  
    useEffect(() => {
      fetchProject();
  
      async function fetchProject() {
        const response = await api.get<ApiResponse<ProjectGetDto>>(
          `/api/projects/${id}`
        );
  
        if (response.data.hasErrors) {
          showNotification({
            message: "Error finding project",
            color: "red",
          });
        }
  
        if (response.data.data) {
          setProject(response.data.data);
          mantineForm.setValues(response.data.data);
          mantineForm.resetDirty();
        }
      }
    }, [id]);
  
    const submitProject = async (values: ProjectCreateUpdateDto) => {
      const response = await api.put<ApiResponse<ProjectGetDto>>(
        `/api/projects/${id}`,
        values
      );
  
      if (response.data.hasErrors) {
        showNotification({ message: "Error updating project", color: "red" });
      }
  
      if (response.data.data) {
        showNotification({
          message: "Project Successfully Updated",
          color: "green",
        });
        navigate(routes.projectListing);
      }
    };
  
    return (
      <Box className={classes.pageContainer}>
        {project && (
          <Flex className={classes.splitContainer}>
            {/* LEFT: FORM */}
            <Box className={classes.leftPane}>
              <form
                onSubmit={mantineForm.onSubmit(submitProject)}
                style={{ width: "100%" }}
              >
                <Card className={classes.card}>
                  <Title className={classes.title}>Update Project</Title>
  
                  <TextInput
                    {...mantineForm.getInputProps("name")}
                    label="Project Name"
                    placeholder="Enter project name"
                    className={classes.input}
                    withAsterisk
                  />
  
                  <TextInput
                    {...mantineForm.getInputProps("description")}
                    label="Description"
                    placeholder="Enter description"
                    className={classes.input}
                    withAsterisk
                  />
  
                  <DateInput
                    value={
                      mantineForm.values.updateDate
                        ? new Date(mantineForm.values.updateDate)
                        : new Date()
                    }
                    label="Last Updated"
                    disabled
                    valueFormat="YYYY-MM-DD hh:mm A"
                    className={classes.input}
                  />
  
                  <Flex justify="flex-end" mt="lg">
                    <Button type="submit" className={classes.submitButton}>
                      Submit
                    </Button>
                    <Space w="sm" />
                    <Button
                      type="button"
                      variant="light"
                      className={classes.cancelButton}
                      onClick={() => navigate(routes.projectListing)}
                    >
                      Cancel
                    </Button>
                  </Flex>
                </Card>
              </form>
            </Box>
  
            {/* RIGHT: IMAGE */}
            <Box className={classes.rightPane}>
              <img
                src="/update.jpg"
                alt="Update Project"
                className={classes.fullImage}
              />
            </Box>
          </Flex>
        )}
      </Box>
    );
  };
  