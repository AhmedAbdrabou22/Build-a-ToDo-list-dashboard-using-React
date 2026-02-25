import React from 'react';

interface TaskSearchProps {
    searchTerm: string;
    onSearchChange: (value: string) => void;
}

const TaskSearch: React.FC<TaskSearchProps> = ({ searchTerm, onSearchChange }) => {
    return (
        <div style={{ marginBottom: '24px' }}>
            <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    fontSize: '16px'
                }}
            />
        </div>
    );
};

export default TaskSearch;