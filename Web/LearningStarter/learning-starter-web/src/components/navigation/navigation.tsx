import React, { useEffect, useState } from "react";
import { routes } from "../../routes";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import {
  Menu,
  Image,
  Container,
  Group,
  useMantineColorScheme,
  Button,
  Flex,
  Text,
  Avatar,
  Title,
  useMantineTheme,
  parseThemeColor,
} from "@mantine/core";
import {
  NAVBAR_HEIGHT,
  NAVBAR_HEIGHT_NUMBER,
} from "../../constants/theme-constants";
import { NavLink, NavLinkProps, useLocation } from "react-router-dom";
import logo from "../../assets/logo.png";
import { UserDto } from "../../constants/types";
import { useAuth } from "../../authentication/use-auth";
import { createStyles } from "@mantine/emotion";

type PrimaryNavigationProps = {
  user?: UserDto;
};

type NavigationItem = {
  text: string;
  icon?: IconProp | undefined;
  hide?: boolean;
} & (
  | {
      nav: Omit<
        NavLinkProps,
        keyof React.AnchorHTMLAttributes<HTMLAnchorElement>
      >;
      children?: never;
    }
  | { nav?: never; children: NavigationItemForceNav[] }
);

export type NavigationItemForceNav = {
  text: string;
  icon?: IconProp | undefined;
  hide?: boolean;
  nav: NavLinkProps;
};

const navigation: NavigationItem[] = [
  {
    text: "Home",
    hide: false,
    nav: {
      to: routes.home,
    },
  },
  {
    text: "User",
    hide: false,
    nav: {
      to: routes.user,
    },
  },
  {
    text: "Projects",
    hide: false,
    nav:{
      to: routes.projectListing,
    },
  },
  {
    text: "Sprints",
    hide: false,
    nav: {
      to: routes.sprintPage,
    }

  },
   { text: "Time Entries",
    hide: false,
    nav: {
      to: routes.timeentry,
    }
  },
  { text: "Tasks",
    hide: false,
    nav: {
      to: routes.task,
    }
  },
];

const DesktopNavigation = () => {
  const { classes, cx } = useStyles();
  const { pathname } = useLocation();
  const [active, setActive] = useState(navigation[0].nav?.to.toString());

  useEffect(() => {
    setActive(pathname);
  }, [pathname, setActive]);

  return (
    <>
      <Container px={0} className={classes.desktopNav}>
        <Flex direction="row" align="center" className={classes.fullHeight}>
          {navigation
            .filter((x) => !x.hide)
            .map((x, i) => {
              if (x.children) {
                return (
                  <Menu trigger="hover" key={i}>
                    <Menu.Target>
                      <Button
                        size="md"
                        className={classes.paddedMenuItem}
                        variant="subtle"
                        key={i}
                      >
                        {x.icon && <FontAwesomeIcon icon={x.icon} />} {x.text}
                      </Button>
                    </Menu.Target>
                    <Menu.Dropdown>
                      {x.children
                        .filter((x) => !x.hide)
                        .map((y) => {
                          return (
                            <Menu.Item
                              key={`${y.text}`}
                              to={y.nav.to}
                              component={NavLink}
                            >
                              <Flex direction="row">
                                <Text size="sm">
                                  {y.icon && <FontAwesomeIcon icon={y.icon} />}{" "}
                                  {y.text}
                                </Text>
                              </Flex>
                            </Menu.Item>
                          );
                        })}
                    </Menu.Dropdown>
                  </Menu>
                );
              }
              return (
                <Button
                  size="md"
                  component={NavLink}
                  to={x.nav.to}
                  className={cx(classes.paddedMenuItem, {
                    [classes.linkActive]: active === x.nav.to,
                  })}
                  variant="subtle"
                  key={i}
                >
                  {x.icon && <FontAwesomeIcon icon={x.icon} />} {x.text}
                </Button>
              );
            })}
        </Flex>
      </Container>
    </>
  );
};

export const PrimaryNavigation: React.FC<PrimaryNavigationProps> = ({
  user,
}) => {
  const { classes } = useStyles();
  const { logout } = useAuth();
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  const dark = colorScheme === "dark";
  return (
   
      <Title order={4}>
      <Container style={{backgroundColor: "#1d2127"}}  px={20} fluid m={0}>
      <Flex direction="row" align="center" justify="space-between" style={{ height: NAVBAR_HEIGHT }}>
  {/* Left: Logo */}
  <Flex style={{ width: "30%" }} align="center">
    <NavLink to={routes.root}>
      <Image
        className={classes.logo}
        w={100}
        h={100}
        radius="sm"
        fallbackSrc="https://placehold.co/600x400?text=Placeholder"
        src={logo}
        alt="logo"
      />
    </NavLink>
  </Flex>

  {/* Center: Navigation Items */}
  <Flex style={{ width: "60%" }} justify="center" align="center">
    {user && <DesktopNavigation />}
  </Flex>

  {/* Right: Avatar */}
  <Flex style={{ width: "20%" }} justify="flex-end" align="center">
    {user && (
      <Menu>
        <Menu.Target>
          <Avatar className={classes.pointer}>
            {user.firstName.substring(0, 1)}
            {user.lastName.substring(0, 1)}
          </Avatar>
        </Menu.Target>
        <Menu.Dropdown>
          <Menu.Item onClick={() => toggleColorScheme()}>
            {dark ? "Light mode" : "Dark mode"}
          </Menu.Item>
          <Menu.Item onClick={() => logout()}>Sign Out</Menu.Item>
        </Menu.Dropdown>
      </Menu>
    )}
  </Flex>
</Flex>

      </Container>
      </Title>
  );
};

const useStyles = createStyles((theme) => {
  return {
    
    pointer: {
      cursor: "pointer",
    },
    logo: {
      cursor: "pointer",
      marginRight: "5px",
      paddingTop: "5px",
      height: NAVBAR_HEIGHT,
    },
    paddedMenuItem: {
      margin: "0px 8px",
      position: "relative", // required for underline
      color: theme.white,
      fontWeight: 500,
      fontSize: "1rem",
      paddingBottom: "6px",
      transition: "color 0.2s ease",
      "&:hover": {
        color: theme.colors.blue[4],
        backgroundColor: "transparent"
      },
      "&::after": {
        content: '""',
        position: "absolute",
        width: 0,
        height: "2px",
        left: 0,
        bottom: 0,
        backgroundColor:"#b20300",
        transition: "width 0.3s ease",
      },
      "&:hover::after": {
        width: "100%",
      },
    },
    linkActive: {
      color: "#d1d7eo",
      "&::after": {
        width: "100%",
      },},
    desktopNav: {
      height: NAVBAR_HEIGHT,
      justifyContent: "center",
      alignItems: "center"
    },
    fullHeight: {
      height: "100%",
    },
  };
});
