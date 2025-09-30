import TaskItem from './TaskItem'

const TaskList = ({
    tasks,
    onToggleTask,
    onEditTask,
    onDeleteTask,
    filter,
}) => {
    const filteredTasks = tasks.filter(task => {
        switch (filter) {
            case 'completed':
                return task.completed
            case 'incomplete':
                return !task.completed
            default:
                return true
        }
    })

    if (filteredTasks.length === 0) {
        return (
            <div className="empty-state">
                {filter === 'all'
                    ? 'No tasks yet. Add one above!'
                    : `No ${filter} tasks.`
                }
            </div>
        )
    }

    return (
        <div className="task-list">
            {filteredTasks.map(task => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={onToggleTask}
                    onEdit={onEditTask}
                    onDelete={onDeleteTask}
                />
            ))}
        </div>
    )
}

export default TaskList