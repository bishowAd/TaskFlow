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
  
    // Load clock-in data from localStorage if it exists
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
      console.error(error);
    }
  };

  const handleClockIn = () => {
    if (!selectedUserId || !selectedTaskId) {
      showNotification({ message: "Please select User ID and Task ID!", color: "red" });
      return;
    }
    const now = new Date();
    setClockInTime(now);
  
    // Save to localStorage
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
        setTimeEntries((prev) => [...prev, response.data.data]);
        showNotification({ message: "Clocked Out and entry saved!", color: "blue" });
      }
      resetClockForm();
  
      // Clear localStorage
      localStorage.removeItem("clockInTime");
      localStorage.removeItem("selectedUserId");
      localStorage.removeItem("selectedTaskId");
    } catch (error) {
      showNotification({ message: "Error saving time entry", color: "red" });
      console.error(error);
    }
  };
  

  const resetClockForm = () => {
    setClockInTime(null);
    setSelectedUserId("");
    setSelectedTaskId("");
  };

  const handleCreate = async () => {
    try {
      const payload: TimeEntryCreateDto = {
        taskId: Number(newTimeEntry.taskId),
        userId: Number(newTimeEntry.userId),
        startDate: newTimeEntry.startDate,
        endDate: newTimeEntry.endDate,
      };
      const response = await api.post<ApiResponse<TimeEntryGetDto>>("/api/TimeEntries", payload);
      if (response.data.data) {
        setTimeEntries((prev) => [...prev, response.data.data]);
        showNotification({ message: "Time Entry created!", color: "green" });
        setIsCreateModalOpen(false);
        resetForm();
      }
    } catch (error) {
      showNotification({ message: "Error creating time entry", color: "red" });
    }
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
        resetForm();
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

  const resetForm = () => {
    setNewTimeEntry({
      taskId: "",
      userId: "",
      startDate: new Date().toISOString(),
      endDate: new Date().toISOString(),
    });
    setCurrentId(null);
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

        {/* MANUAL CREATE ENTRY BUTTON */}
        <Group justify="center" mb="xl">
          <Button
            onClick={() => { resetForm(); setIsCreateModalOpen(true); } }
            variant="filled"
            color="blue"
          >
            Create Manual Entry
          </Button>
        </Group>

        {/* CREATE MODAL */}
        <Modal opened={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Create Time Entry" centered>
          <TextInput
            label="Task ID"
            type="number"
            value={newTimeEntry.taskId}
            onChange={(e) => setNewTimeEntry({ ...newTimeEntry, taskId: e.currentTarget.value })}
            required />
          <Space h="md" />
          <TextInput
            label="User ID"
            type="number"
            value={newTimeEntry.userId}
            onChange={(e) => setNewTimeEntry({ ...newTimeEntry, userId: e.currentTarget.value })}
            required />
          <Space h="md" />
          <DateTimePicker
            label="Start Date & Time"
            value={new Date(newTimeEntry.startDate)}
            onChange={(date) => setNewTimeEntry({ ...newTimeEntry, startDate: date?.toISOString() || newTimeEntry.startDate })}
            required />
          <Space h="md" />
          <DateTimePicker
            label="End Date & Time"
            value={new Date(newTimeEntry.endDate)}
            onChange={(date) => setNewTimeEntry({ ...newTimeEntry, endDate: date?.toISOString() || newTimeEntry.endDate })}
            required />
          <Space h="md" />
          <Button onClick={handleCreate} color="green" fullWidth>
            Create
          </Button>
        </Modal>

        {/* EDIT MODAL */}
        <Modal opened={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Time Entry" centered>
          <TextInput
            label="Task ID"
            type="number"
            value={newTimeEntry.taskId}
            onChange={(e) => setNewTimeEntry({ ...newTimeEntry, taskId: e.currentTarget.value })}
            required />
          <Space h="md" />
          <TextInput
            label="User ID"
            type="number"
            value={newTimeEntry.userId}
            onChange={(e) => setNewTimeEntry({ ...newTimeEntry, userId: e.currentTarget.value })}
            required />
          <Space h="md" />
          <DateTimePicker
            label="Start Date & Time"
            value={new Date(newTimeEntry.startDate)}
            onChange={(date) => setNewTimeEntry({ ...newTimeEntry, startDate: date?.toISOString() || newTimeEntry.startDate })}
            required />
          <Space h="md" />
          <DateTimePicker
            label="End Date & Time"
            value={new Date(newTimeEntry.endDate)}
            onChange={(date) => setNewTimeEntry({ ...newTimeEntry, endDate: date?.toISOString() || newTimeEntry.endDate })}
            required />
          <Space h="md" />
          <Button onClick={handleUpdate} color="blue" fullWidth>
            Update
          </Button>
        </Modal>

        <Space h="xl" />

        {/* Time Entry Cards */}
        <SimpleGrid cols={3} spacing="lg">
          {timeEntries.map((entry) => (
            <Card key={entry.id} shadow="md" padding="lg" radius="md" withBorder>
              <Title order={4}>Entry #{entry.id}</Title>
              <p><strong>Task ID:</strong> {entry.taskId}</p>
              <p><strong>User ID:</strong> {entry.userId}</p>
              <p><strong>Start:</strong> {new Date(entry.startDate).toLocaleString()}</p>
              <p><strong>End:</strong> {new Date(entry.endDate).toLocaleString()}</p>
              <p><strong>Duration:</strong> {Math.round((new Date(entry.endDate).getTime() - new Date(entry.startDate).getTime()) / 60000)} minutes</p>

              <Group mt="md" grow>
                <Button variant="light" color="yellow" onClick={() => openEditModal(entry)}>
                  Edit
                </Button>
                {/* <Button variant="light" color="red" onClick={() => handleDelete(entry.id)}>
              Delete
            </Button> */}
              </Group>
            </Card>
          ))}
        </SimpleGrid>

        <Divider my="xl" />
      </Container>
    </div><AppFooter></AppFooter></>
  );
};

export default TimeEntries;
