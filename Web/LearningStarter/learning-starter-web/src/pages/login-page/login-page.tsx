import {
  Button,
  Container,
  Text,
  TextInput,
  PasswordInput,
  Divider,
  Anchor,
  Stack,
  Paper,
} from "@mantine/core";
import { useForm, FormErrors } from "@mantine/form";
import { useAsyncFn } from "react-use";
import { showNotification } from "@mantine/notifications";
import { PageWrapper } from "../../components/page-wrapper/page-wrapper";
import api from "../../config/axios";
import { ApiResponse } from "../../constants/types";
import { createStyles } from "@mantine/emotion";
import { routes } from "../../routes";
import { useNavigate } from "react-router-dom";

type LoginRequest = {
  userName: string;
  password: string;
};

type LoginResponse = ApiResponse<boolean>;

export const LoginPage = ({ fetchCurrentUser }: { fetchCurrentUser: () => void }) => {
  const { classes } = useStyles();
  const navigate = useNavigate();

  const form = useForm<LoginRequest>({
    initialValues: {
      userName: "",
      password: "",
    },
    validate: {
      userName: (value) => (!value ? "Username must not be empty" : null),
      password: (value) => (!value ? "Password must not be empty" : null),
    },
  });
  const navigate = useNavigate();
  const [, submitLogin] = useAsyncFn(async (values: LoginRequest) => {
    const response = await api.post<LoginResponse>(`/api/authenticate`, values);
    if (response.data.hasErrors) {
      const formErrors: FormErrors = response.data.errors.reduce((prev, curr) => {
        Object.assign(prev, { [curr.property]: curr.message });
        return prev;
      }, {} as FormErrors);
      form.setErrors(formErrors);
    }

    if (response.data.data) {
      showNotification({ message: "Successfully Logged In!", color: "green" });
      fetchCurrentUser();
    }
  }, []);

  function navigates(user: string): void {
    throw new Error("Function not implemented.");
  }

  return (
    <PageWrapper>
      <div className={classes.background}>
        <div className={classes.wrapper}>
          <div className={classes.formSection}>
            <Paper radius="md" p="xl" withBorder style={{ backgroundColor: "#1d2127" }}>
              <Text size="xl" fw={700} mb="md" c="white">Log In</Text>
              <Text size="sm" color="dimmed" mb="xl">Welcome back! Please enter your details.</Text>
              <form onSubmit={form.onSubmit(submitLogin)}>
                <Stack justify="sm">
                  <TextInput
                    placeholder="Email"
                    {...form.getInputProps("userName")}
                    error={form.errors.userName}
                  />
                  <PasswordInput
                    placeholder="Password"
                    {...form.getInputProps("password")}
                    error={form.errors.password}
                  />
                  <Anchor href="#" size="sm" style={{ textAlign: "left" }}>Forgot password?</Anchor>
                  <Button type="submit" fullWidth color="violet">
                    Log in
                  </Button>
                </Stack>
              </form>
              <Divider labelPosition="center" my="lg" />
              <Text size="sm" style={{ textAlign: "center" }}>
                Don’t have an account?{" "}
                <Anchor
  component="button"
  onClick={() => navigate("/user")}
  color="violet"
  size="sm"
>
  Sign Up
</Anchor>
              </Text>
            </Paper>
          </div>
          <div className={classes.imageSection}></div>
        </div>
      </div>
    </PageWrapper>
  );
};

const useStyles = createStyles(() => ({
  wrapper: {
    height: "100%",
    display: "flex",
    justifyContent: "center",
    width: "100%",
    maxWidth: "60vw",
    minHeight: "80vh",
    borderRadius: "20px",
    margin: "auto",
    marginTop: "2%",
    overflow: "hidden",
  },
  background: {
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage: "url('/background.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  formSection: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderTopLeftRadius: "20px",
    borderBottomLeftRadius: "20px",
    padding: "1rem",
    backgroundColor: "#f8f9fa",
  },
  imageSection: {
    flex: 1,
    backgroundImage: "url('/loginside.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderTopRightRadius: "20px",
    borderBottomRightRadius: "20px",
    backgroundRepeat: "no-repeat",
  },
}));
