import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Box, Button, Container, Space, Text, Title, useMantineColorScheme } from "@mantine/core";
import { createStyles } from "@mantine/emotion";
import { routes } from "../../routes";
import { Link, useNavigate } from "react-router-dom";
import { AppFooter } from "../../components/footer/footer";

export const LandingPage = () => {
  const { classes } = useStyles();
  const navigate = useNavigate();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <><div className={classes.homePageContainer}>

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

        <Box className={classes.videoCard}>
          <video autoPlay loop muted playsInline className={classes.videoBackground}>
            <source src="/video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <Link to={routes.user} style={{ textDecoration: 'none' }}>
  <Box className={classes.videoOverlay} style={{ cursor: "pointer" }}>
    <Text className={classes.videoText}>🎯 Get Started</Text>
  </Box>
</Link>
        </Box>

      </Box>
    </div><AppFooter></AppFooter></>
  );
};

const useStyles = createStyles((theme) => ({
  homePageContainer: {
    width: '100%',
    minHeight: '100vh',
    backgroundColor: "#1d2127",
    fontFamily: "'Montserrat', sans-serif",
    display: "flex",
    flexDirection: "column",        // make stacking vertical
    alignItems: "center",
    justifyContent: "flex-start",   // start from top
    paddingTop: "2rem",             // space for navbar if needed
    paddingBottom: "5rem",
  },
  
  centeredContent: {
    position: "relative", // no need to shift with transform
    display: "flex",
    backgroundColor: "#252930",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "2rem",
    width: "100%",
maxWidth: "95vw", // or "1200px" for large screens
              // helps prevent stretching
    minHeight: "auto",               // responsive height
    borderRadius: "30px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
    padding: "3rem",
    zIndex: 10,
    margin: "0 auto"
  },
  

  mainTitle: {
    fontSize: "7rem",
    fontWeight: 900,
    textAlign: "center",
    color: "#d1d7eo",
    fontFamily: "'Montserrat', sans-serif",
  },
  subtitle: {
    fontSize: "2rem",
    color: "#aaaeb6",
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
  videoCard: {
    position: 'relative',
    width: '100%',
    height: "100%",
    maxHeight: "70vh",
    borderRadius: '20px',
    overflow: 'hidden',
    marginTop: '2rem',
    boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
  },

  videoBackground: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },

  videoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'rgba(0, 0, 0, 0.2)',
  },

  videoText: {
    backgroundColor: '#fff',
    padding: '0.5rem 1.2rem',
    borderRadius: '12px',
    fontSize: '1.2rem',
    fontWeight: 600,
    color: '#5e0b15',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
  },

}));
