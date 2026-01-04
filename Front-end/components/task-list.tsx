"use client";

import { useEffect, useState } from "react";
import { getTasks, updateTask, deleteTask } from "@/lib/api";
import { TaskItem } from "@/components/task-item";
import { Empty } from "@/components/ui/empty";

export interface Task {
  _id: string;
  title: string;
  completed: boolean;
}

export function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // 🔹 FETCH TASKS FROM BACKEND (MongoDB)
  const fetchTasks = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const res = await getTasks(token);
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // 🔹 UPDATE TASK
  const handleUpdateTask = async (id: string, updates: Partial<Task>) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    await updateTask(token, id, updates);
    fetchTasks(); // refresh list
  };

  // 🔹 DELETE TASK
  const handleDeleteTask = async (id: string) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    await deleteTask(token, id);
    fetchTasks(); // refresh list
  };

  if (tasks.length === 0) {
    return (
      <Empty
        title="No tasks yet"
        description="Add your first task to get started"
        className="border-dashed"
      />
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
        />
      ))}
    </div>
  );
}
