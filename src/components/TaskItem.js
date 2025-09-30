import { useState } from 'react'
import {
    PencilIcon,
    TrashIcon,
    CheckIcon,
    XMarkIcon
} from '@heroicons/react/24/solid'

import {
    XCircleIcon,
} from '@heroicons/react/24/outline'

const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false)
    const [editTitle, setEditTitle] = useState(task.title)

    const handleEdit = () => {
        if (editTitle.trim()) {
            onEdit(task.id, editTitle.trim())
            setIsEditing(false)
        }
    }

    const handleCancel = () => {
        setEditTitle(task.title)
        setIsEditing(false)
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleEdit()
        } else if (e.key === 'Escape') {
            handleCancel()
        }
    }

    return (
        <div className={`task-item ${task.completed ? 'completed' : ''}`}>
            <div className="task-content">
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    className="task-checkbox"
                />

                {isEditing ? (
                    <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        onBlur={handleEdit}
                        onKeyPress={handleKeyPress}
                        className="task-edit-input"
                        autoFocus
                    />
                ) : (
                    <span
                        className="task-title"
                        onDoubleClick={() => setIsEditing(true)}
                    >
                        {task.title}
                    </span>
                )}
            </div>

            <div className="task-actions">
                {!isEditing && (
                    <>
                        <button
                            onClick={() => setIsEditing(true)}
                            className="btn btn-edit"
                            aria-label="Edit task"
                        >
                            <PencilIcon className="h-5 w-5" />
                        </button>
                        <button
                            onClick={() => onDelete(task.id)}
                            className="btn btn-delete"
                            aria-label="Delete task"
                        >
                            <TrashIcon className="h-5 w-5" />
                        </button>
                    </>
                )}
                {isEditing && (
                    <>
                        <button
                            onClick={handleEdit}
                            className="btn btn-save"
                            aria-label="Save changes"
                        >
                            <CheckIcon className="h-6 w-6" />
                        </button>
                        <button
                            onClick={handleCancel}
                            className="btn btn-cancel"
                            aria-label="Cancel editing"
                        >
                            <XCircleIcon className="h-6 w-6" />
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}

export default TaskItem