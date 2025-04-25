import {
  Button,
  Flex,
  Modal,
  Space,
  TextInput,
  Switch,
} from "@mantine/core";
import { useEffect, useState } from "react";
import {
  ApiResponse,
  SprintCreateUpdateDto,
  SprintGetDto,
} from "../../constants/types";
import api from "../../config/axios";
import { useNavigate, useParams } from "react-router-dom";
import { showNotification } from "@mantine/notifications";
import { useForm } from "@mantine/form";
import { routes } from "../../routes";
import { DateInput } from "@mantine/dates";
import { useDisclosure } from "@mantine/hooks";

export const SprintUpdate = () => {
  const [sprint, setsprint] = useState<SprintGetDto>();
  const navigate = useNavigate();
  const { id } = useParams();
  const [opened, { open, close }] = useDisclosure(true);
  const mantineForm = useForm<SprintCreateUpdateDto>({
    initialValues: {
      description: "",
      startDate: "",
      endDate: "",
      createdDate: "",
      id: 0,
      name: "",
      projectId: 0,
      isCompleted: false,
    },
  });

  useEffect(() => {
    fetchSprint();

    async function fetchSprint() {
      const response = await api.get<ApiResponse<SprintGetDto>>(
        `/api/sprints/${id}`
      );

      if (response.data.hasErrors) {
        showNotification({ message: "Error finding sprints", color: "red" });
      }

      if (response.data.data) {
        setsprint(response.data.data);
        mantineForm.setValues({
          ...response.data.data,
          isCompleted: response.data.data.isCompleted ?? false,
        });
        mantineForm.resetDirty();
      }
    }
  }, [id]);

  const submitSprint = async (values: SprintCreateUpdateDto) => {
    const response = await api.put<ApiResponse<SprintGetDto>>(
      `/api/sprints/${id}`,
      values
    );
    if (response.data.hasErrors) {
      showNotification({ message: "Error updating Sprints", color: "red" });
    }

    if (response.data.data) {
      showNotification({
        message: "Sprint Successfully Updated",
        color: "green",
      });
      close();
      navigate(routes.sprintPage);
    }
  };

  return (
    <>
      <Modal
        opened={opened}
        onClose={() => {
          close();
          navigate(routes.sprintPage);
        }}
        title="Update Sprint"
        centered
        size="lg"
        overlayProps={{ blur: 2, opacity: 0.15 }}
      >
        {sprint && (
          <form onSubmit={mantineForm.onSubmit(submitSprint)}>
            <TextInput
              {...mantineForm.getInputProps("name")}
              label="Name"
              withAsterisk
            />
            <TextInput
              {...mantineForm.getInputProps("description")}
              label="Description"
              withAsterisk
            />
            <DateInput
              label="Start Date"
              value={
                mantineForm.values.startDate
                  ? new Date(mantineForm.values.startDate)
                  : undefined
              }
              onChange={(date) =>
                mantineForm.setFieldValue(
                  "startDate",
                  date instanceof Date ? date.toISOString() : ""
                )
              }
              valueFormat="YYYY-MM-DD"
              placeholder="Pick a date"
            />

            <DateInput
              label="End Date"
              value={
                mantineForm.values.endDate
                  ? new Date(mantineForm.values.endDate)
                  : undefined
              }
              onChange={(date) =>
                mantineForm.setFieldValue(
                  "endDate",
                  date instanceof Date ? date.toISOString() : ""
                )
              }
              valueFormat="YYYY-MM-DD"
              placeholder="Pick a date"
            />

            <Space h="md" />
            <Switch
              label="Completed"
              checked={mantineForm.values.isCompleted}
              onChange={(event) =>
                mantineForm.setFieldValue("isCompleted", event.currentTarget.checked)
              }
            />
            <Space h="lg" />

            <Flex justify="flex-end">
              <Button type="submit">Update</Button>
              <Space w={8} />
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  close();
                  navigate(routes.sprintPage);
                }}
              >
                Cancel
              </Button>
            </Flex>
          </form>
        )}
      </Modal>
    </>
  );
};
