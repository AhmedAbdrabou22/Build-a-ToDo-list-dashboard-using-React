import React from 'react';

interface TaskCardProps {
    title: string;
    description: string;
    onDragStart: (e: React.DragEvent) => void;
    onDelete?: () => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ title, description, onDragStart, onDelete }) => {
    return (
        <div
            draggable
            onDragStart={onDragStart}
            style={{
                backgroundColor: 'white',
                padding: '12px',
                marginBottom: '10px',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                cursor: 'grab',
                border: '1px solid #e0e0e0'
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                    onMouseDown={(e) => { e.stopPropagation(); e.preventDefault(); }}
                    onClick={(e) => { e.stopPropagation(); onDelete?.(); }}
                    style={{ background: 'transparent', border: 'none', color: '#c00', cursor: 'pointer' }}
                    aria-label="Delete task"
                >
                    ×
                </button>
            </div>
            <h4 style={{ margin: '0 0 8px 0', fontSize: '16px' }}>{title}</h4>
            <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>{description}</p>
        </div>
    );
};

export default TaskCard;