
import { useState } from 'react'
import { PlusIcon } from '@heroicons/react/20/solid'

const AddTaskForm = ({ onAddTask }) => {
    const [title, setTitle] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (title.trim()) {
            onAddTask(title.trim())
            setTitle('')
        }
    }

    return (
        <form onSubmit={handleSubmit} className="add-task-form">
            <div className="input-group">
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter a new task..."
                    className="task-input"
                    aria-label="New task title"
                />
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={!title.trim()}
                    aria-label="Add task"
                    title="Add task"
                >
                    <PlusIcon className="h-4 w-4 " />
                </button>
            </div>
        </form>
    )
}

export default AddTaskForm