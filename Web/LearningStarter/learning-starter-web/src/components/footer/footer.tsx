import { Box, Text, Group, Anchor, Divider } from "@mantine/core";
import { createStyles } from "@mantine/emotion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedin,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";

const useFooterStyles = createStyles((theme) => ({
  footer: {
    width: "100%",
    marginTop: "0",
    padding: "2rem 1.5rem",
    backgroundColor: "#1d2127",
    borderTop: "1px solid #2c313a",
    fontFamily: "'Nunito', sans-serif",
  },
  inner: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1rem",
    textAlign: "center",
  },
  brand: {
    fontSize: "1.5rem",
    fontWeight: 700,
    color: "#b20030",
    fontFamily: "'Montserrat', sans-serif",
  },
  links: {
    display: "flex",
    gap: "1.5rem",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  link: {
    color: "#aaaeb6",
    fontSize: "0.95rem",
    textDecoration: "none",
    "&:hover": {
      color: "#ffffff",
    },
  },
  social: {
    display: "flex",
    gap: "1rem",
    fontSize: "1.2rem",
    color: "#aaaeb6",
    "& svg:hover": {
      color: "#ffffff",
    },
  },
  copyright: {
    color: "#6c737d",
    fontSize: "0.85rem",
    marginTop: "1rem",
  },
}));

export const AppFooter = () => {
  const { classes } = useFooterStyles();

  return (
    <Box className={classes.footer}>
      <Box className={classes.inner}>
        <Text className={classes.brand}>TaskFlow</Text>

        <Group className={classes.links}>
          <Anchor href="#" className={classes.link}>
            Home
          </Anchor>
          <Anchor href="#" className={classes.link}>
            Projects
          </Anchor>
          <Anchor href="#" className={classes.link}>
            Sprints
          </Anchor>
          <Anchor href="#" className={classes.link}>
            Privacy Policy
          </Anchor>
        </Group>

        <Group className={classes.social}>
          <a href="https://github.com" target="_blank" rel="noreferrer">
            <FontAwesomeIcon icon={faGithub} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <FontAwesomeIcon icon={faTwitter} />
          </a>
        </Group>

        <Divider my="sm" opacity={0.1} style={{ width: "100%" }} />

        <Text className={classes.copyright}>
          © {new Date().getFullYear()} TaskFlow. All rights reserved.
        </Text>
      </Box>
    </Box>
  );
};
