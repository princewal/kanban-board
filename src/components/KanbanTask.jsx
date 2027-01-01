import { useEffect, useRef, useState } from "react"
import { Draggable } from "@hello-pangea/dnd"

import KanbanTaskEditor from "./KanbanTaskEditor"
import KanbanTaskViewer from "./KanbanTaskViewer"

export default function KanbanTask({ task, index, onUpdate, onDelete }) {
  // Tracking whether the task is being edited
  const [isEditing, setIsEditing] = useState(false)
  // temporarily hold the task content while editing
  const [tempContent, setTempContent] = useState(task.content)

  //Reference to the textarea DOM element for the auto-focusing
  const textareaRef = useRef(null)

  // focus and scroll to the end of the textarea when editing starts
  useEffect(() => {
    if (isEditing && textareaRef.current) {
      const textarea = textareaRef.current
      textarea.focus()
      textarea.setSelectionRange(textarea.value.length, textarea.value.length)
      textarea.scrollTop = textarea.scrollHeight
    }
  }, [isEditing])

  //handle saving the updated content
  const handleSave = () => {
    onUpdate(task.id, tempContent)
    setIsEditing(false)
  }

  // Cancel editing restore original
  const handleCancel = () => {
    setTempContent(task.content)
    setIsEditing(false)
  }

  return (
    // wrap task in a draggable element using react-beautiful-dnd
    <Draggable draggableId={task.id} index={index} >
      {(provided, snapshot) => (
        <div ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={"group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg p-2 shadow-sm hover:shadow-md transition-all duration-200" +
            `${snapshot.isDragging ? "rotate-3 shadow-lg ring-2 ring-blue-300 ring-opacity-50" : ""
            }`
          }
        >
          {/* Inner container to render task editor or task viewer */}
          <div className="relative">
            {isEditing ?
              (<KanbanTaskEditor taskId={task.id} tempContent={tempContent} setTempContent={setTempContent} onSave={handleSave} onCancel={handleCancel} onDelete={onDelete}
                textareaRef={textareaRef}
              />) :
              (<KanbanTaskViewer content={task.content} createdAt={task.createdAt} onEdit={() => setIsEditing(true)}
                onDelete={() => onDelete(task.id)}
              />)
            }
          </div>
        </div>
      )}
    </Draggable>
  )
}
