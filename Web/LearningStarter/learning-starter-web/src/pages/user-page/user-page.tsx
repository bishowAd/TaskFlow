import { useState, useEffect } from "react";
import { Container, Grid, Card, TextInput, Text, Button, Space, Group } from "@mantine/core";
import { showNotification } from "@mantine/notifications";
import { useNavigate } from "react-router-dom";
import { createStyles } from "@mantine/emotion";
import api from "../../config/axios";
import { ApiResponse, UserDto } from "../../constants/types";

interface UserCreateDto {
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
  password: string;
  role?: string;
}

export interface UserGetDto {
  id: number;
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
}


// interface UserGetDto{
//   firstName: string;
//   lastName: string;
//   userName: string;
//   email: string;
//   password: string;
//   role?: string;
// }


const useStyles = createStyles((theme) => ({
  root: {
    backgroundColor: "#11284b",
    minHeight: "100vh",
    padding: theme.spacing.xl,
  },
  card: {
    backgroundColor: "#1A1B1E",
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    boxShadow: theme.shadows.sm,
    cursor: "pointer",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    "&:hover": {
      transform: "scale(1.05)",
      boxShadow: theme.shadows.md,
      border: `2px solid white`,
    },
  },
}));

export const UserSignUp = () => {
  const [user, setUser] = useState<UserCreateDto>({
    firstName: "",
    lastName: "",
    userName: "",
    email: "",
    password: "",
    role: "User",
  });

  const [users, setUsers] = useState<UserGetDto[]>([]);
  const { classes } = useStyles();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      const response = await api.post<ApiResponse<UserCreateDto>>("/api/users", user);
      if (response.data.hasErrors) {
        showNotification({ message: "Error creating user", color: "red" });
      } else {
        showNotification({ message: "User created successfully!", color: "green" });
        setUser({
          firstName: "",
          lastName: "",
          userName: "",
          email: "",
          password: "",
          role: "User",
        });
        fetchUsers();
      }
    } catch (error) {
      console.error("Error creating user:", error);
      showNotification({ message: "Network error while creating user", color: "red" });
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await api.get<ApiResponse<UserGetDto[]>>("/api/users");
      if (response.data.data) {
        setUsers(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
      showNotification({ message: "Network error fetching users", color: "red" });
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <Container className={classes.root}>
      <Container size="xs">
        <Text size="xl" fw={700} style={{ textAlign: "center", margin: "1rem 0" }} mb="md" color="white">
          Sign Up
        </Text>
        <Space h="md" />
        <TextInput
          label="First Name"
          name="firstName"
          value={user.firstName}
          onChange={handleChange}
          required
        />
        <Space h="md" />
        <TextInput
          label="Last Name"
          name="lastName"
          value={user.lastName}
          onChange={handleChange}
          required
        />
        <Space h="md" />
        <TextInput
          label="Username"
          name="userName"
          value={user.userName}
          onChange={handleChange}
          required
        />
        <Space h="md" />
        <TextInput
          label="Email"
          name="email"
          type="email"
          value={user.email}
          onChange={handleChange}
          required
        />
        <Space h="md" />
        <TextInput
          label="Password"
          name="password"
          type="password"
          value={user.password}
          onChange={handleChange}
          required
        />
        <Space h="md" />
        <Group justify="center">
          <Button onClick={handleSubmit}>Sign Up</Button>
        </Group>
      </Container>

      {/* List of users */}
      <Space h="xl" />
      <Text size="xl" fw={700} color="white" mb="md" style={{ textAlign: "center", margin: "1rem 0" }}>
        Registered Users
      </Text>
      <Grid>
        {users.map((u) => (
          <Grid.Col span={4} key={u.id}>
            <Card className={classes.card}>
              <Text size="lg" fw={600}>
                {u.firstName} {u.lastName}
              </Text>
              <Text size="sm" color="dimmed">
                Username: {u.userName}
              </Text>
              <Text size="sm" color="dimmed">
                Email: {u.email}
              </Text>
            </Card>
          </Grid.Col>
        ))}
      </Grid>
    </Container>
  );
};

export default UserSignUp;
