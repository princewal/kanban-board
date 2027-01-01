import { useState } from "react"
import { Trash2, Plus } from "lucide-react"
import { Droppable } from "@hello-pangea/dnd"

import KanbanTask from "./KanbanTask"
import Button from "./ui/Button"

export default function KanbanColumn({ column, onDeleteColumn, onAddTask, onUpdateTitle, onUpdateTask, onDeleteTask }) {
  const [isEditingTitle, setIsEditingTitle] = useState(false)

  //temporarily store colum title while editin
  const [tempTitle, setTempTitle] = useState(column.title)

  // Save the new title and exit edit mode
  const handleTitleSave = () => {
    onUpdateTitle(column.id, tempTitle)
    setIsEditingTitle(false)
  }

  // Cancel editing and revert to original title
  const handleTitleCancel = () => {
    setTempTitle(column.title)
    setIsEditingTitle(false)
  }

  // Allow keyboard interaction: Enter to save, Escape to cancel
  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleTitleSave()
    if (e.key === "Escape") handleTitleCancel()
  }

  return (
    <div className="flex-shrink-0 w-80">
      <div className="h-[85vh] overflow-hidden bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col transition-colors">
        {/* Section header */}
        <div className="px-4 py-1 border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-700">
          <div className="flex items-center justify-between mb-2 ">
            {isEditingTitle ? (
              <input type="text"
                value={tempTitle}
                onChange={e => setTempTitle(e.target.value)}
                onBlur={handleTitleSave}
                onKeyDown={handleKeyPress}
                autoFocus
                className="w-full text-lg font-semibold bg-transparent text-gray-800 dark:text-white focus:outline-none"
              />
            ) : (
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white cursor-pointer hover:text-blue-600 dark:hover:text-blue-500 transition-colors"
                onClick={() => setIsEditingTitle(true)}
              >
                {column.title}
              </h3>
            )}

            {/* Delete button */}
            <Button className="rounded-full text-red-600 hover:text-red-700 hover:bg-pink-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-600"
              onClick={() => onDeleteColumn(column.id)}
            >
              <Trash2 className="h-6 w-6 " />
            </Button>
          </div>
          {/* Show task count and Add button */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500 dark:text-gray-400 ">
              {column.tasks.length}{" "}
              {column.tasks.length === 1 ? "task" : "tasks"}
            </span>

            {/* Add button */}
            <Button className="h-8 px-2 rounded-md text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:text-blue-500 dark:hover:text-blue-400 dark:hover:bg-blue-500/10"
              onClick={() => onAddTask(column.id)}
            >
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          </div>
        </div>
        {/* Droppable area for tasks using drag and drop */}
        <Droppable droppableId={column.id}>
          {(provided, snapshot) => (
            <div ref={provided.innerRef}
              {...provided.droppableProps}
              className={`p-4 overflow-y-auto flex-1 min-h-0 ${snapshot.isDraggingOver ? "bg-blue-50 dark:bg-blue-500" : ""
                }`}
            >
              <div className="space-y-3">
                {/* Render each task */}
                {column.tasks.map((task, index) => (
                  <KanbanTask key={task.id} task={task} index={index} onUpdate={onUpdateTask} onDelete={onDeleteTask} />
                ))}
              </div>
            </div>
          )}
        </Droppable>
      </div>
    </div>
  )
}
