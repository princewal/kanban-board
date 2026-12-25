import Button from "./ui/Button"

export default function KanbanTaskViewer({ content, createdAt, onEdit }) {
  return (
    <>
      <div
        onClick={onEdit}
        className="text-sm text-gray-800 dark:text-gray-100 leading-relaxed hover:text-gray-900 dark:hover:text-white cursor-text h-[70px] overflow-y-auto pr-1"
      >
        {content}
      </div>
      {/* delete button */}

      {/* display created date  */}
      <div className="mt-3 text-xs text-gray-400 dark:text-gray-500">
        Created {new Date(createdAt).toLocaleDateString()}
      </div>
    </>
  )
}
