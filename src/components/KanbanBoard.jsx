import {useState} from "react"

import KanbanColumn from "./KanbanColumn"
import Button from "./ui/Button"

export default function KanbanBoard() {
  const defaultColumns = [
    {
      id: "todo",
      title: "To Do",
      tasks: [
        {
          id: "task-1",
          content: "Design new landing page",
          createdAt: new Date("2026-07025T00:00:00"),

        },
        {
          id: "task-2",
          content: "Setup database",
          createdAt: new Date("2026-07025T00:00:00"),

        },
      ]
    },
     {
      id: "in-progress",
      title: "In Progress",
      tasks: [
        {
          id: "task-3",
          content: "Implement user authentication",
          createdAt: new Date("2026-07025T00:00:00"),

        },
      ]
    },
    {
      id: "done",
      title: "Done",
      tasks: [
        {
          id: "task-4",
          content: "Create project structure",
          createdAt: new Date("2026-07025T00:00:00"),

        },
      ]
    }
  ]

  const [columns, setColumns] = useState(defaultColumns)
  return (
    // Full screen flex container with light/dark theme support
    <div className="w-full min-h-screen bg-gray dark:bg-gray-900 tranistion-colors">
      {/* Horizontal scrollable container for columns */}
      <div className="flex gap-6 overflow-x-auto pb-6 px-6 w-full">
        {columns.map( column => (
          <KanbanColumn key={column.id} column={column} />
        ))}
      </div>    
    </div>
    )
}
