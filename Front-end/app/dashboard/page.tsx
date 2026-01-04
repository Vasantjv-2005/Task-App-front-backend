"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { TaskList } from "@/components/task-list"
import { AddTaskDialog } from "@/components/add-task-dialog"
import { useToast } from "@/hooks/use-toast"

export interface Task {
  _id: string
  title: string
  description?: string
  completed: boolean
  createdAt: string
}

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const token = localStorage.getItem("token")
    console.log("[v0] Dashboard mount - Token found:", !!token)

    if (!token) {
      console.log("[v0] No token found, redirecting to login")
      router.push("/login")
      return
    }
    fetchTasks()
  }, [router])

  const fetchTasks = async () => {
    const token = localStorage.getItem("token")
    if (!token) return

    try {
      const response = await fetch("http://localhost:5000/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        const data = await response.json()
        setTasks(data)
      } else {
        toast({ variant: "destructive", title: "Error", description: "Failed to fetch tasks" })
      }
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to connect to server" })
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    router.push("/login")
  }

  const handleAddTask = async (title: string, description: string) => {
    const token = localStorage.getItem("token")
    if (!token) return

    try {
      const response = await fetch("http://localhost:5000/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ title, description }),
      })

      if (response.ok) {
        toast({ title: "Success", description: "Task added successfully" })
        fetchTasks()
      } else {
        toast({ variant: "destructive", title: "Error", description: "Failed to add task" })
      }
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to connect to server" })
    }
  }

  const handleUpdateTask = async (id: string, updates: Partial<Task>) => {
    const token = localStorage.getItem("token")
    if (!token) return

    try {
      const response = await fetch(`http://localhost:5000/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(updates),
      })

      if (response.ok) {
        toast({ title: "Success", description: "Task updated successfully" })
        fetchTasks()
      } else {
        toast({ variant: "destructive", title: "Error", description: "Failed to update task" })
      }
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to connect to server" })
    }
  }

  const handleDeleteTask = async (id: string) => {
    const token = localStorage.getItem("token")
    if (!token) return

    try {
      const response = await fetch(`http://localhost:5000/tasks/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        toast({ title: "Success", description: "Task deleted successfully" })
        fetchTasks()
      } else {
        toast({ variant: "destructive", title: "Error", description: "Failed to delete task" })
      }
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to connect to server" })
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">My Tasks</h1>
            <p className="text-muted-foreground">Manage your daily tasks efficiently</p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            Logout
          </Button>
        </div>

        <div className="mb-6">
          <AddTaskDialog onAddTask={handleAddTask} />
        </div>

        <TaskList tasks={tasks} onUpdateTask={handleUpdateTask} onDeleteTask={handleDeleteTask} />
      </div>
    </div>
  )
}
