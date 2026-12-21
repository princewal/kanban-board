import { useState } from "react"

import KanbanTaskEditor from "./KanbanTaskEditor"
import KanbanTaskViewer from "./KanbanTaskViewer"

export default function KanbanTask({ task, index }) {
  const [isEditing, setIsEdition] = useState(false)

  return (
    <div className="group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg p-2 shadow-sm hover:shadow-md transition-all duration-200" >
      {/* Inner container to render task editor or task viewer */}
      <div>
        {isEditing ?
        (<KanbanTaskEditor taskId={task.id} />) :
        ( <KanbanTaskViewer content={task.content} createdAt={task.createdAt} /> )
        }
      </div>
    </div>
  )
}
