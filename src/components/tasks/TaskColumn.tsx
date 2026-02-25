import React, { useState } from 'react';
import TaskCard from './TaskCard';

interface TaskColumnProps {
    title: string;
    tasks: Array<{
        id: number;
        title: string;
        description: string;
        status: string;
    }>;
    onDragStart: (e: React.DragEvent, taskId: number) => void;
    onDragOver: (e: React.DragEvent) => void;
    onDrop: (e: React.DragEvent, status: string) => void;
    onAddTask?: (title: string, description: string) => void;
    onDelete?: (id: number) => void;
}

const TaskColumn: React.FC<TaskColumnProps> = ({
    title,
    tasks,
    onDragStart,
    onDragOver,
    onDrop,
    onAddTask,
    onDelete
}) => {
    const [showForm, setShowForm] = useState(false);
    const [newTitle, setNewTitle] = useState('');
    const [newDescription, setNewDescription] = useState('');
    const columnColors: Record<string, string> = {
        'Backlog': '#f8f9fa',
        'In Progress': '#e3f2fd',
        'Review': '#fff3e0',
        'Done': '#e8f5e9'
    };

    const taskCount = tasks?.length || 0;

    const handleSave = () => {
        if (!newTitle.trim()) return;
        onAddTask?.(newTitle.trim(), newDescription.trim());
        setNewTitle('');
        setNewDescription('');
        setShowForm(false);
    };

    if (taskCount === 0) {
        return (
            <div
                style={{
                    backgroundColor: columnColors[title] || '#f8f9fa',
                    padding: '16px',
                    borderRadius: '12px',
                    minHeight: '500px',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column'
                }}
                onDragOver={onDragOver}
                onDrop={(e) => onDrop(e, title)}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', alignItems: 'center' }}>
                    <h3 style={{ margin: 0 }}>{title}</h3>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <button
                            onClick={() => setShowForm(s => !s)}
                            style={{
                                padding: '6px 10px',
                                backgroundColor: '#007bff',
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: 'pointer'
                            }}
                        >
                            Add Task
                        </button>
                        <span style={{
                            backgroundColor: 'rgba(0,0,0,0.1)',
                            padding: '4px 8px',
                            borderRadius: '12px',
                            fontSize: '14px'
                        }}>
                            0
                        </span>
                    </div>
                </div>
                <div style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#999',
                    fontSize: '14px'
                }}>
                    <div style={{ width: '100%' }}>
                        <div style={{ textAlign: 'center' }}>No tasks yet</div>
                        {showForm && (
                            <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <input
                                    value={newTitle}
                                    onChange={(e) => setNewTitle(e.target.value)}
                                    placeholder="Title"
                                    style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ddd' }}
                                />
                                <textarea
                                    value={newDescription}
                                    onChange={(e) => setNewDescription(e.target.value)}
                                    placeholder="Description"
                                    style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ddd', minHeight: '80px' }}
                                />
                                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                    <button onClick={() => { setShowForm(false); setNewTitle(''); setNewDescription(''); }} style={{ padding: '6px 10px' }}>Cancel</button>
                                    <button onClick={handleSave} style={{ padding: '6px 10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '6px' }}>Save</button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            style={{
                backgroundColor: columnColors[title] || '#f8f9fa',
                padding: '16px',
                borderRadius: '12px',
                minHeight: '500px',
                width: '100%'
            }}
            onDragOver={onDragOver}
            onDrop={(e) => onDrop(e, title)}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h3 style={{ margin: 0 }}>{title}</h3>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <button
                        onClick={() => setShowForm(s => !s)}
                        style={{
                            padding: '6px 10px',
                            backgroundColor: '#007bff',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer'
                        }}
                    >
                        Add Task
                    </button>
                    <span style={{
                        backgroundColor: 'rgba(0,0,0,0.1)',
                        padding: '4px 8px',
                        borderRadius: '12px',
                        fontSize: '14px'
                    }}>
                        {taskCount}
                    </span>
                </div>
            </div>

            {showForm && (
                <div style={{ marginBottom: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <input
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder="Title"
                        style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ddd' }}
                    />
                    <textarea
                        value={newDescription}
                        onChange={(e) => setNewDescription(e.target.value)}
                        placeholder="Description"
                        style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ddd', minHeight: '80px' }}
                    />
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                        <button onClick={() => { setShowForm(false); setNewTitle(''); setNewDescription(''); }} style={{ padding: '6px 10px' }}>Cancel</button>
                        <button onClick={handleSave} style={{ padding: '6px 10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '6px' }}>Save</button>
                    </div>
                </div>
            )}

            <div>
                {tasks.map(task => (
                    <TaskCard
                        key={task.id}
                        title={task.title}
                        description={task.description}
                        onDragStart={(e) => onDragStart(e, task.id)}
                        onDelete={() => onDelete?.(task.id)}
                    />
                ))}
            </div>
        </div>
    );
};

export default TaskColumn;