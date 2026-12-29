import { Trash2 } from "lucide-react"
import Button from "./ui/Button"

export default function KanbanTaskViewer({ content, createdAt, onEdit, onDelete }) {
  return (
    <>
      <div
        onClick={onEdit}
        className="text-sm text-gray-800 dark:text-gray-100 leading-relaxed hover:text-gray-900 dark:hover:text-white cursor-text h-[70px] overflow-y-auto pr-1"
      >
        {content}
      </div>
      {/* delete button */}
      <Button className="absolute top-0 right-0 rounded-full h-8 w-8 transitions-colors text-red-600 hover:text-red-700 hover:bg-pink-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-600 opacity-0 group-hover:opacity-100"
        onClick={onDelete}>
        <Trash2 className="h-4 w-4" />
      </Button>
      {/* display created date  */}
      <div className="mt-3 text-xs text-gray-400 dark:text-gray-500">
        Created {new Date(createdAt).toLocaleDateString()}
      </div>
    </>
  )
}
