import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  Container,
  Flex,
  Space,
  Text,
  Textarea,
  Title,
} from "@mantine/core";
import { showNotification } from "@mantine/notifications";
import api from "../../config/axios";
import { ApiResponse, TaskEventGetDto, TaskGetDto, UserDto } from "../../constants/types";

export const TaskDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [task, setTask] = useState<TaskGetDto | null>(null);
  const [events, setEvents] = useState<TaskEventGetDto[]>([]);
  const [newEvent, setNewEvent] = useState("");
  const [currentUser, setCurrentUser] = useState<UserDto | null>(null);

  useEffect(() => {
    fetchTask();
    fetchEvents();
    fetchCurrentUser();
  }, [id]);

  const fetchTask = async () => {
    const response = await api.get<ApiResponse<TaskGetDto>>(`/api/tasks/${id}`);
    if (response.data.data) {
      setTask(response.data.data);
    }
  };

  const fetchEvents = async () => {
    const response = await api.get<ApiResponse<TaskEventGetDto[]>>(`/api/task-events`);
    if (response.data.data) {
      const taskEvents = response.data.data.filter(e => e.taskId === Number(id));
      setEvents(taskEvents);
    }
  };

  const fetchCurrentUser = async () => {
    const response = await api.get<ApiResponse<UserDto>>(`/api/get-current-user`);
    if (response.data.data) {
      setCurrentUser(response.data.data);
    }
  };

  const handleAddEvent = async () => {
    if (!newEvent.trim()) {
      showNotification({ message: "Event description cannot be empty", color: "red" });
      return;
    }
    if (!currentUser) {
      showNotification({ message: "User not found", color: "red" });
      return;
    }
    const response = await api.post<ApiResponse<TaskEventGetDto>>(`/api/task-events`, {
      taskId: Number(id),
      userId: currentUser.id,
      eventDescription: newEvent, 
    });
    if (response.data.hasErrors) {
      showNotification({ message: "Error adding event", color: "red" });
    } else {
      showNotification({ message: "Event added successfully", color: "green" });
      setNewEvent("");
      fetchEvents();
    }
  };

  return (
    <Container>
      <Title order={2}>Task Details</Title>
      {task && (
        <>
          <Text mt="md"><strong>Title:</strong> {task.title}</Text>
          <Text><strong>Description:</strong> {task.description}</Text>
        </>
      )}

      <Space h="xl" />
      <Title order={3}>Task Events</Title>
      <Space h="sm" />

      {events.length === 0 ? (
        <Text c="dimmed">No events yet.</Text>
      ) : (
        events.map(event => (
          <Card key={event.id} shadow="sm" mb="sm" withBorder>
            <Text>{event.eventDescription}</Text>
            <Text size="xs" c="dimmed">
              Created At: {new Date(event.createdAt).toLocaleString()}
            </Text>
          </Card>
        ))
      )}

      <Space h="lg" />
      <Title order={4}>Add New Event</Title>
      <Textarea
        placeholder="Enter event description"
        value={newEvent}
        onChange={e => setNewEvent(e.currentTarget.value)}
        mt="sm"
      />
      <Button mt="md" onClick={handleAddEvent}>
        Add Event
      </Button>
    </Container>
  );
};
