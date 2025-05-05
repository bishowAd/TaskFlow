import { useForm } from "@mantine/form";
import {
  ApiResponse,
  ProjectCreateUpdateDto,
  ProjectGetDto,
} from "../../constants/types";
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
import { DateInput } from "@mantine/dates";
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

export const ProjectCreate = () => {
  const navigate = useNavigate();
  const { classes } = useStyles();

  const mantineForm = useForm<ProjectCreateUpdateDto>({
    initialValues: {
      name: "",
      description: "",
      createDate: new Date().toISOString(),
      updateDate: "",
      endDate: "",
      isCompleted: false
    },
  });

  const submitProject = async (values: ProjectCreateUpdateDto) => {
    const response = await api.post<ApiResponse<ProjectGetDto>>(
      "/api/projects",
      values
    );

    if (response.data.hasErrors) {
      showNotification({ message: "Error Creating Project", color: "red" });
    }

    if (response.data.data) {
      showNotification({
        message: "Project Successfully Created",
        color: "green",
      });
      navigate(routes.projectListing);
    }
  };

  return (
    <><Box className={classes.pageContainer}>
      <Flex className={classes.splitContainer}>
        {/* LEFT SIDE: Form */}
        <Box className={classes.leftPane}>
          <form
            onSubmit={mantineForm.onSubmit(submitProject)}
            style={{ width: "100%" }}
          >
            <Card className={classes.card}>
              <Title className={classes.title}>Create New Project</Title>

              <TextInput
                {...mantineForm.getInputProps("name")}
                label="Project Name"
                placeholder="Enter project name"
                className={classes.input}
                withAsterisk />

              <TextInput
                {...mantineForm.getInputProps("description")}
                label="Description"
                placeholder="Enter description"
                className={classes.input}
                withAsterisk />

              <DateInput
                value={mantineForm.values.createDate
                  ? new Date(mantineForm.values.createDate)
                  : new Date()}
                label="Created Date"
                disabled
                valueFormat="YYYY-MM-DD hh:mm A"
                className={classes.input} />

              <DateInput
                value={mantineForm.values.endDate
                  ? new Date(mantineForm.values.endDate)
                  : null}
                onChange={(date) =>
                  mantineForm.setFieldValue("endDate", date?.toISOString() || "")
                }
                label="Due Date"
                valueFormat="YYYY-MM-DD"
                className={classes.input} />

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

        {/* RIGHT SIDE: Image */}
        <Box className={classes.rightPane}>
          <img
            src="/project.jpg"
            alt="image"
            className={classes.image} />
        </Box>
      </Flex>
    </Box><AppFooter></AppFooter></>
  );
};