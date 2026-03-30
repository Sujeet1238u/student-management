import { useState } from 'react'

export default function TaskItem({ task, deleteTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedText, setEditedText] = useState(task.text)

  const handleSave = () => {
    const trimmedText = editedText.trim()

    if (!trimmedText) {
      return
    }

    editTask(task.id, trimmedText)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditedText(task.text)
    setIsEditing(false)
  }

  return (
    <li className="task-item">
      {isEditing ? (
        <>
          <input
            type="text"
            value={editedText}
            onChange={(event) => setEditedText(event.target.value)}
          />
          <button type="button" onClick={handleSave}>
            Save
          </button>
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        </>
      ) : (
        <>
          <span className="task-text">{task.text}</span>
          <button type="button" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        </>
      )}

      <button
        className="delete-button"
        type="button"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>
    </li>
  )
}
