import { useState } from "react"
import { Plus } from "lucide-react"
import { DragDropContext } from "@hello-pangea/dnd"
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

  const addColumn = () => {
    setColumns([
      ...columns,
      {
        id: `column-${Date.now()}`,
        title: "New Column",
        tasks: []
      }
    ])
  }

  const deleteColumn = (columnId) => {
    setColumns(columns.filter(col => col.id !== columnId))
  }

  // Update the title of a specific column
  const updateColumnTitle = (columnId, newTitle) => {
    setColumns(
      columns.map(col =>
        col.id === columnId ? { ...col, title: newTitle } : col
      )
    )
  }

  // Add a new task
  const addTask = (columnId) => {
    const newTask = {
      id: `task-${Date.now()}`,
      content: "New task",
      createdAt: new Date(),
    }
    setColumns(
      columns.map(col => col.id === columnId ? { ...col, tasks: [...col.tasks, newTask] } : col

      )
    )
  }

  // update the content of specific task
  const updateTask = (taskId, newContent) => {
    setColumns(
      columns.map(col => ({
        ...col,
        tasks: col.tasks.map(task => task.id === taskId ? { ...task, content: newContent } :
          task
        )
      }))
    )
  }

  // Delete task by ID
  const deleteTask = (taskId) => {
    setColumns(
      columns.map((col) => ({
        tasks: col.tasks.filter(task => task.id !== taskId)
      }))
    )
  }

  //handle logic when a task is dragged and dropped
  const handleDragEnd = (result) => {
    // Destruture source and destination from the drag "result" object
    const { destination, source } = result

    // Ignore the drop if there is no valid destination or dropped back to same location
    if (!destination && destination.index === source.index) return

    //find the column object for the source of the drag
    const sourceColumn = columns.find(col => col.id === source.droppableId)

    //find the column object for destinaton of the drag
    const destColumn = columns.find(col => col.id === destination.droppableId)

    // If either column is not found do nothing
    if (!sourceColumn || !destColumn) return

    // Create a shallow copy of the soure column's tasks to avoid direct mutation
    const sourceTasks = [...sourceColumn.tasks]

    // Remove the task from the sourceTasks array using the index
    const [movedTask] = sourceTasks.splice(source.index, 1)

    // If the task is moved within the same column (re-ordering)
    if (sourceColumn === destColumn) {
      // Insert the task at the new position within the same task array
      sourceTasks.splice(destination.index, 0, movedTask)

      //update the columns state with the modified columns
      setColumns(
        columns.map((col) =>
          col.id === sourceColumn.id ? { ...col, tasks: sourceTasks } : col
        )
      )
    } else {
      // if a task is moved to a different column

      //create a shallow copy of the destination columns tasks
      const destTasks = [...destColumn.tasks]

      //insert the moved task into the destinaton at the target index
      destTasks.splice(destination.index, 0, movedTask)

      // update both the source and destination columns in the state
      setColumns(
        columns.map((col) => {
          // update the source column
          if (col.id === sourceColumn.id) return { ...col, tasks: sourceTasks }
          //update destination column
          if (col.id === destColumn.id) return { ...col, tasks: destTasks }
          //unchanged columns
          return col
        })
      )
    }

  }

  return (
    // Full screen flex container with light/dark theme support
    <div className="w-full min-h-screen bg-gray dark:bg-gray-900 tranistion-colors">
      {/* Wrap everything in DragDropContext to enable drag and drop */}
      <DragDropContext onDragEnd={handleDragEnd}>

        {/* Horizontal scrollable container for columns */}
        <div className="flex gap-6 overflow-x-auto pb-6 px-6 w-full">
          {columns.map(column => (
            <KanbanColumn key={column.id} column={column} onDeleteColumn={deleteColumn} onAddTask={addTask} onUpdateTitle={updateColumnTitle}
              onUpdateTask={updateTask} onDeleteTask={deleteTask}
            />
          ))}

          {/* Add new column button */}
          <div className="flex-shrink-0">
            <Button className="h-12 px-6 rounded-md bg-white/50 dark:bg-gray-700 dark:text-white hover:bg-white/80 dark:hover:bg-gray-600 border-dashed border-2 border-gray-300 dark:border-gray-500 hover:border-gray-400 transition-all duration-200"
              onClick={addColumn}
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Column
            </Button>
          </div>
        </div>
      </DragDropContext>
    </div>
  )
}
