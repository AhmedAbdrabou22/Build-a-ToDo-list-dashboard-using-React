import React, { useState, useEffect } from 'react';
import TaskColumn from '../components/tasks/TaskColumn';
import TaskSearch from '../components/tasks/TaskSearch';
import { useFetch } from '../components/hooks/useFetch';
import { useMutate } from '../components/hooks/useMutate';

const MainPage = () => {
    const { data: apiTasks, isLoading, error } = useFetch({
        queryKey: ['tasks'],
        endpoint: 'https://699f072978dda56d396c2e0a.mockapi.io/api/v1/tasks/tasks'
    });

    const [tasks, setTasks] = useState<any[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState({
        Backlog: 1,
        'In Progress': 1,
        Review: 1,
        Done: 1
    });

    useEffect(() => {
        if (apiTasks) {
            const formattedTasks = apiTasks.map(task => ({
                id: parseInt(task.id),
                title: task.title,
                description: task.description,
                status: task.column // تمام! column فيها القيم المظبوطة
            }));
            setTasks(formattedTasks);
        }
    }, [apiTasks]);

    const createTask = useMutate<
        { id: string; title: string; description: string; column: string },
        { title: string; description: string; column: string }
    >({
        endpoint: 'https://699f072978dda56d396c2e0a.mockapi.io/api/v1/tasks/tasks',
        method: 'post',
        onSuccess: (data) => {
            const formatted = {
                id: parseInt(data.id),
                title: data.title,
                description: data.description,
                status: data.column
            };
            setTasks(prev => [formatted, ...prev]);
        },
        onError: (err) => {
            console.error('Create task error', err);
        }
    });

    const updateTask = useMutate<
        { id: string; title?: string; description?: string; column?: string },
        { id: number; title?: string; description?: string; column?: string }
    >({
        endpoint: 'https://699f072978dda56d396c2e0a.mockapi.io/api/v1/tasks/tasks',
        method: 'put',
        onSuccess: (data) => {
            const updated = {
                id: parseInt((data as any).id),
                title: (data as any).title,
                description: (data as any).description,
                status: (data as any).column
            };
            setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
        },
        onError: (err) => console.error('Update task error', err)
    });

    const deleteTask = useMutate<
        unknown,
        { id: number }
    >({
        endpoint: 'https://699f072978dda56d396c2e0a.mockapi.io/api/v1/tasks/tasks',
        method: 'delete',
        onSuccess: () => { },
        onError: (err) => console.error('Delete task error', err)
    });

    const itemsPerPage = 3;

    const filteredTasks = tasks.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getTasksByStatus = (status: string) => {
        return filteredTasks.filter(task => task.status === status);
    };

    const getPaginatedTasks = (status: string) => {
        const statusTasks = getTasksByStatus(status);
        const start = (currentPage[status as keyof typeof currentPage] - 1) * itemsPerPage;
        return statusTasks.slice(start, start + itemsPerPage);
    };

    const getTotalPages = (status: string) => {
        return Math.ceil(getTasksByStatus(status).length / itemsPerPage);
    };

    const handleDragStart = (e: React.DragEvent, taskId: number) => {
        e.dataTransfer.setData('taskId', taskId.toString());
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent, newStatus: string) => {
        e.preventDefault();
        const taskId = parseInt(e.dataTransfer.getData('taskId'));

        setTasks(prevTasks =>
            prevTasks.map(task =>
                task.id === taskId ? { ...task, status: newStatus } : task
            )
        );

        updateTask.mutate({ id: taskId, column: newStatus });

    };

    const handleAddTask = (column: string, title: string, description: string) => {
        createTask.mutate({ title, description, column });
    };

    const handleDeleteTask = (id: number) => {
        setTasks(prev => prev.filter(t => t.id !== id));
        deleteTask.mutate({ id });
    };

    const columns = ['Backlog', 'In Progress', 'Review', 'Done'];

    if (isLoading) {
        return (
            <div style={{
                padding: '24px',
                maxWidth: '1400px',
                margin: '0 auto',
                textAlign: 'center',
                marginTop: '50px'
            }}>
                <h2>Loading tasks...</h2>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{
                padding: '24px',
                maxWidth: '1400px',
                margin: '0 auto',
                textAlign: 'center',
                marginTop: '50px',
                color: 'red'
            }}>
                <h2>Error loading tasks!</h2>
                <p>{error.message}</p>
                <button
                    onClick={() => window.location.reload()}
                    style={{
                        padding: '8px 16px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        marginTop: '16px'
                    }}
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '32px' }}>Task Dashboard</h1>

            <TaskSearch searchTerm={searchTerm} onSearchChange={setSearchTerm} />

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '20px'
            }}>
                {columns.map(column => (
                    <div key={column}>
                        <TaskColumn
                            title={column}
                            tasks={getPaginatedTasks(column)}
                            onDragStart={handleDragStart}
                            onDragOver={handleDragOver}
                            onDrop={handleDrop}
                            onAddTask={(title, description) => handleAddTask(column, title, description)}
                            onDelete={(id: number) => handleDeleteTask(id)}
                        />

                        {getTotalPages(column) > 1 && (
                            <div style={{
                                display: 'flex',
                                justifyContent: 'center',
                                gap: '8px',
                                marginTop: '16px'
                            }}>
                                {[...Array(getTotalPages(column))].map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setCurrentPage(prev => ({
                                            ...prev,
                                            [column]: i + 1
                                        }))}
                                        style={{
                                            padding: '4px 8px',
                                            backgroundColor: currentPage[column as keyof typeof currentPage] === i + 1 ? '#007bff' : 'white',
                                            color: currentPage[column as keyof typeof currentPage] === i + 1 ? 'white' : 'black',
                                            border: '1px solid #ddd',
                                            borderRadius: '4px',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        {i + 1}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MainPage;