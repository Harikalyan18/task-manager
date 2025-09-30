// src/components/TaskFilter.js
import React from 'react';

const TaskFilter = ({
    currentFilter,
    onFilterChange,
    taskCounts,
}) => {
    const filters = [
        { key: 'all', label: 'All' },
        { key: 'incomplete', label: 'To Do' },
        { key: 'completed', label: 'Completed' },
    ];

    return (
        <div className="task-filter">
            {filters.map(({ key, label }) => (
                <button
                    key={key}
                    onClick={() => onFilterChange(key)}
                    className={`filter-btn ${currentFilter === key ? 'active' : ''}`}
                >
                    {label} ({taskCounts[key]})
                </button>
            ))}
        </div>
    );
};

export default TaskFilter;