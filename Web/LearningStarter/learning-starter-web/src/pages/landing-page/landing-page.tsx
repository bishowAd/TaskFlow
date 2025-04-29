import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Box, Button, Container, Space, Text, Title, useMantineColorScheme } from "@mantine/core";
import { createStyles } from "@mantine/emotion";
import { routes } from "../../routes";
import { useNavigate } from "react-router-dom";

export const LandingPage = () => {
  const { classes } = useStyles();
  const navigate = useNavigate();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <div className={classes.homePageContainer}>
      <Container size="md">
        <Box className={classes.centeredContent}>
          <Title className={classes.mainTitle}>
            TaskFlow
          </Title>
          <Text className={classes.subtitle}>
            Organize. Prioritize. Succeed.
          </Text>

          <Box className={classes.buttonGroup}>
            <Button 
              className={classes.createButton} 
              leftSection={<FontAwesomeIcon icon={faPlus} />} 
              onClick={() => navigate(routes.projectCreate)}
              size="lg"
            >
              New Project
            </Button>

            <Button 
              className={classes.tasksButton} 
              onClick={() => navigate(routes.myTasks)}
              size="lg"
            >
              My Tasks
            </Button>
          </Box>
        </Box>
      </Container>
    </div>
  );
};

const useStyles = createStyles((theme) => ({
  homePageContainer: {
    width: '100vw',
    height: '100vh',
    backgroundColor: "#f4f6f8", // Light background for better contrast
    fontFamily: " 'Montserrat', sans-serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  centeredContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "2rem",
  },
  mainTitle: {
    fontSize: "7rem",
    fontWeight: 900,
    textAlign: "center",
    color: "#1a1a1a",
    fontFamily: "'Montserrat', sans-serif",
  },
  subtitle: {
    fontSize: "2rem",
    color: "#555",
    textAlign: "center",
    maxWidth: "500px",
    fontFamily: "'Nunito', sans-serif",
  },
  buttonGroup: {
    display: "flex",
    flexDirection: "row",
    gap: "1.5rem",
    marginTop: "2rem",
  },
  createButton: {
    borderRadius: "30px",
    fontWeight: "normal",
    backgroundColor: "#b20030",
    "&:hover": {
      backgroundColor: "#0052CC",
    },
  },
  tasksButton: {
    borderRadius: "30px",
    fontWeight: "normal",
    backgroundColor: "#003333",
    "&:hover": {
      backgroundColor: "#009624",
    },
  },
}));
