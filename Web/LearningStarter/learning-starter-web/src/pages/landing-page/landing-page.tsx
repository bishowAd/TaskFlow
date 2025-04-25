import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { BackgroundImage, Box, Button, Container, Space, Text, Title, useMantineColorScheme } from "@mantine/core";
import { createStyles } from "@mantine/emotion";
import { routes } from "../../routes";
import { useNavigate } from "react-router-dom";
import TaskFlowLight from "../../assets/TaskFlowLight.webp";
import TaskFlowDark from "../../assets/TaskFlowDark.png";

//This is a basic Component, and since it is used inside of
//'../../routes/config.tsx' line 31, that also makes it a page
export const LandingPage = () => {
  const { classes } = useStyles();
   const navigate = useNavigate();
   const { colorScheme } = useMantineColorScheme();
const isDark = colorScheme === 'dark';

  return (
    <Container className={classes.homePageContainer} size={"md"}>
       <Box maw={700} mx="auto">
  <BackgroundImage
    w={800}
    src={isDark ? TaskFlowDark : TaskFlowLight}
    radius="sm"
    style={{ width: 800, height: 500 }}
    p="md"
  >
  </BackgroundImage>
</Box>
<Box
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5 rem' ,
        marginTop: '1.5rem', 
      }}
    >
    <Button leftSection={<FontAwesomeIcon icon={faPlus} />}
        onClick={() => navigate(routes.projectCreate)}
        size="md"
      >
       New Project
       </Button>
       <Space h="md"/>

       <Button onClick={() => navigate(routes.myTasks)}
        size="md"> My Tasks </Button>
       </Box>

    </Container>
  );
};

const useStyles = createStyles((theme) => ({
  homePageContainer: {
    width: '100vw',
    height: '100vh',
  },
  fullImage: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centeredContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
}));

