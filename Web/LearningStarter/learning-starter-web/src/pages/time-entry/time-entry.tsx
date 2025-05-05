import { useState, useEffect } from "react";
import {
  Container,
  TextInput,
  Button,
  Modal,
  Card,
  Group,
  Space,
  Divider,
  SimpleGrid,
  Title,
} from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { showNotification } from "@mantine/notifications";
import api from "../../config/axios";
import { ApiResponse } from "../../constants/types";
import { AppFooter } from "../../components/footer/footer";

export interface TimeEntryGetDto {
  id: number;
  taskId: number;
  userId: number;
  startDate: string;
  endDate: string;
}

export interface TimeEntryCreateDto {
  taskId: number;
  userId: number;
  startDate: string;
  endDate: string;
}

export interface TimeEntryUpdateDto {
  taskId: number;
  userId: number;
  startDate: string;
  endDate: string;
}

export const TimeEntries = () => {
  const [timeEntries, setTimeEntries] = useState<TimeEntryGetDto[]>([]);
  const [newTimeEntry, setNewTimeEntry] = useState({
    taskId: "",
    userId: "",
    startDate: new Date().toISOString(),
    endDate: new Date().toISOString(),
  });
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentId, setCurrentId] = useState<number | null>(null);

  const [selectedUserId, setSelectedUserId] = useState<string>("");
  const [selectedTaskId, setSelectedTaskId] = useState<string>("");
  const [clockInTime, setClockInTime] = useState<Date | null>(null);

  useEffect(() => {
    fetchTimeEntries();

    const storedClockIn = localStorage.getItem("clockInTime");
    const storedUserId = localStorage.getItem("selectedUserId");
    const storedTaskId = localStorage.getItem("selectedTaskId");

    if (storedClockIn && storedUserId && storedTaskId) {
      setClockInTime(new Date(storedClockIn));
      setSelectedUserId(storedUserId);
      setSelectedTaskId(storedTaskId);
    }
  }, []);

  const fetchTimeEntries = async () => {
    try {
      const response = await api.get<ApiResponse<TimeEntryGetDto[]>>("/api/TimeEntries");
      if (response.data.data) {
        setTimeEntries(response.data.data);
      }
    } catch (error) {
      showNotification({ message: "Error fetching time entries", color: "red" });
    }
  };

  const handleClockIn = () => {
    if (!selectedUserId || !selectedTaskId) {
      showNotification({ message: "Please select User ID and Task ID!", color: "red" });
      return;
    }
    const now = new Date();
    setClockInTime(now);
    localStorage.setItem("clockInTime", now.toISOString());
    localStorage.setItem("selectedUserId", selectedUserId);
    localStorage.setItem("selectedTaskId", selectedTaskId);
    showNotification({ message: "Clocked In!", color: "green" });
  };

  const handleClockOut = async () => {
    if (!clockInTime) {
      showNotification({ message: "You must clock in first!", color: "red" });
      return;
    }

    const now = new Date();
    const payload: TimeEntryCreateDto = {
      userId: Number(selectedUserId),
      taskId: Number(selectedTaskId),
      startDate: clockInTime.toISOString(),
      endDate: now.toISOString(),
    };

    try {
      const response = await api.post<ApiResponse<TimeEntryGetDto>>("/api/TimeEntries", payload);
      if (response.data.data) {
        const newEntry = {
          ...response.data.data,
          startDate: payload.startDate,
          endDate: payload.endDate,
        };
        setTimeEntries((prev) => [...prev, newEntry]);
        showNotification({ message: "Clocked Out and entry saved!", color: "blue" });
      }
      resetClockForm();
      localStorage.removeItem("clockInTime");
      localStorage.removeItem("selectedUserId");
      localStorage.removeItem("selectedTaskId");
    } catch (error) {
      showNotification({ message: "Error saving time entry", color: "red" });
    }
  };

  const resetClockForm = () => {
    setClockInTime(null);
    setSelectedUserId("");
    setSelectedTaskId("");
  };

  const handleUpdate = async () => {
    if (currentId == null) return;
    try {
      const payload: TimeEntryUpdateDto = {
        taskId: Number(newTimeEntry.taskId),
        userId: Number(newTimeEntry.userId),
        startDate: newTimeEntry.startDate,
        endDate: newTimeEntry.endDate,
      };
      const response = await api.put<ApiResponse<TimeEntryGetDto>>(`/api/TimeEntries/${currentId}`, payload);
      if (response.data.data) {
        setTimeEntries((prev) =>
          prev.map((entry) => (entry.id === currentId ? response.data.data! : entry))
        );
        showNotification({ message: "Time Entry updated!", color: "green" });
        setIsEditModalOpen(false);
        resetClockForm();
      }
    } catch (error) {
      showNotification({ message: "Error updating time entry", color: "red" });
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await api.delete<ApiResponse<boolean>>(`/api/TimeEntries/${id}`);
      setTimeEntries((prev) => prev.filter((entry) => entry.id !== id));
      showNotification({ message: "Time Entry deleted!", color: "green" });
    } catch (error) {
      showNotification({ message: "Error deleting time entry", color: "red" });
    }
  };

  const openEditModal = (entry: TimeEntryGetDto) => {
    setNewTimeEntry({
      taskId: String(entry.taskId),
      userId: String(entry.userId),
      startDate: entry.startDate,
      endDate: entry.endDate,
    });
    setCurrentId(entry.id);
    setIsEditModalOpen(true);
  };

  const renderDuration = (startDate: string, endDate: string) => {
    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();
    const durationMinutes = Math.max(0, Math.round((end - start) / 60000));
    return `${durationMinutes} minute${durationMinutes !== 1 ? 's' : ''}`;
  };

  return (
    <><div style={{
      backgroundColor: "#1d2127",
      marginTop: "2%",
      marginBottom: "1%",
      marginLeft: "auto",
      marginRight: "auto",
      width: "100%",
      maxWidth: "90%",
      borderRadius: "20px",
      padding: "2vw",
      justifyContent: "center",
    }}>
      <Container>
        <Title order={2} style={{ textAlign: "center", margin: "1rem 0" }} my="md">
          Manage Time Entries
        </Title>

        {/* CLOCK IN / CLOCK OUT CARD */}
        <Card shadow="sm" padding="lg" radius="md" withBorder mb="lg">
          <Title order={4} mb="md">Clock In / Clock Out</Title>

          <TextInput
            label="User ID"
            placeholder="Enter User ID"
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(e.currentTarget.value)}
            required />
          <Space h="md" />

          <TextInput
            label="Task ID"
            placeholder="Enter Task ID"
            value={selectedTaskId}
            onChange={(e) => setSelectedTaskId(e.currentTarget.value)}
            required />
          <Space h="md" />

          {clockInTime ? (
            <Button color="red" fullWidth onClick={handleClockOut}>
              Clock Out
            </Button>
          ) : (
            <Button color="green" fullWidth onClick={handleClockIn}>
              Clock In
            </Button>
          )}
        </Card>

        {/* Time Entry Cards */}
        <SimpleGrid cols={3} spacing="lg">
          {timeEntries.map((entry) => (
            <Card key={entry.id} shadow="md" padding="lg" radius="md" withBorder>
              <Title order={4}>Entry #{entry.id}</Title>
              <p><strong>Task ID:</strong> {entry.taskId}</p>
              <p><strong>User ID:</strong> {entry.userId}</p>
              <p><strong>Start:</strong> {new Date(entry.startDate).toLocaleString()}</p>
              <p><strong>End:</strong> {new Date(entry.endDate).toLocaleString()}</p>
              <p><strong>Duration:</strong> {renderDuration(entry.startDate, entry.endDate)}</p>
              <Group mt="md" grow>
                <Button variant="light" color="yellow" onClick={() => openEditModal(entry)}>
                  Edit
                </Button>
                <Button variant="light" color="red" onClick={() => handleDelete(entry.id)}>
              Delete
            </Button>
              </Group>
            </Card>
          ))}
        </SimpleGrid>

        <Divider my="xl" />
      </Container>
    </div><AppFooter /></>
  );
};

export default TimeEntries;
