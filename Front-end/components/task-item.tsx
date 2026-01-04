"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { EditTaskDialog } from "@/components/edit-task-dialog"
import type { Task } from "@/app/dashboard/page"

interface TaskItemProps {
  task: Task
  onUpdate: (id: string, updates: Partial<Task>) => void
  onDelete: (id: string) => void
}

export function TaskItem({ task, onUpdate, onDelete }: TaskItemProps) {
  return (
    <div className="flex items-center justify-between p-4 border rounded-lg bg-card hover:shadow-sm transition-shadow">
      <div className="flex items-center space-x-4">
        <Checkbox
          checked={task.completed}
          onCheckedChange={(checked) => onUpdate(task._id, { completed: !!checked })}
        />
        <div className={task.completed ? "line-through text-muted-foreground" : ""}>
          <h3 className="font-medium">{task.title}</h3>
          {task.description && <p className="text-sm text-muted-foreground">{task.description}</p>}
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <EditTaskDialog task={task} onUpdate={onUpdate} />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(task._id)}
          className="text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
