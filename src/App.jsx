import React, { useState, useEffect } from 'react';
import { 
  DndContext, 
  closestCorners, 
  PointerSensor, 
  useSensor, 
  useSensors 
} from '@dnd-kit/core';
import Board from './components/Board';
import AddTaskForm from './components/AddTaskForm';
import TaskModal from './components/TaskModal';
import './App.css';

const USERS = [
  { id: 1, name: 'Admin', color: '#6366f1', avatar: 'AD' },
  { id: 2, name: 'Ivan', color: '#ec4899', avatar: 'IV' },
  { id: 3, name: 'Alice', color: '#10b981', avatar: 'AL' }
];

const COLUMNS = [
  { id: 'backlog', title: 'Backlog', limit: 10 },
  { id: 'ready', title: 'Ready', limit: 5 },
  { id: 'inProgress', title: 'In Progress', limit: 3 },
  { id: 'finished', title: 'Finished', limit: 10 }
];

export default function App() {
  // --- СОСТОЯНИЕ (STATE) ---
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('kanban-v3');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentUser, setCurrentUser] = useState(USERS[0]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // --- ЭФФЕКТЫ ---
  useEffect(() => {
    localStorage.setItem('kanban-v3', JSON.stringify(tasks));
  }, [tasks]);

  // --- НАСТРОЙКА SENSORS ДЛЯ DND (ЧТОБЫ КЛИК РАБОТАЛ) ---
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 }
    })
  );

  // --- ОБРАБОТЧИКИ (HANDLERS) ---
  const addTask = (title, desc, deadline) => {
    const newTask = {
      id: `task-${Date.now()}`,
      title,
      description: desc,
      deadline,
      status: 'backlog',
      assignee: currentUser,
      comments: []
    };
    setTasks([...tasks, newTask]);
  };

  const updateTaskData = (taskId, newData) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, ...newData } : t));
    if (selectedTask?.id === taskId) {
      setSelectedTask(prev => ({ ...prev, ...newData }));
    }
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;
    updateTaskData(active.id, { status: over.id });
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
    if (selectedTask?.id === id) setSelectedTask(null);
  };

  // --- ОТРЕСОВКА (RENDER) ---
  return (
    <div className="kanban-app">
      <header className="main-header">
        <div className="logo">KanbanPro</div>
        <input 
          className="search-bar" 
          placeholder="Поиск..." 
          onChange={e => setSearchQuery(e.target.value.toLowerCase())} 
        />
        <div className="user-section">
          <div className="avatar-list">
            {USERS.map(u => (
              <div 
                key={u.id} 
                className={`avatar-item ${currentUser.id === u.id ? 'active' : ''}`}
                style={{ backgroundColor: u.color }}
                onClick={() => setCurrentUser(u)}
              >
                {u.avatar}
              </div>
            ))}
          </div>
        </div>
      </header>

      <AddTaskForm onAdd={addTask} />

      <DndContext 
        sensors={sensors} 
        collisionDetection={closestCorners} 
        onDragEnd={handleDragEnd}
      >
        <Board 
          columns={COLUMNS} 
          tasks={tasks.filter(t => t.title.toLowerCase().includes(searchQuery))}
          onOpenTask={setSelectedTask} 
          onUpdate={updateTaskData}
          onDelete={deleteTask}
        />
      </DndContext>

      {selectedTask && (
        <TaskModal 
          task={selectedTask}
          users={USERS}
          currentUser={currentUser}
          onClose={() => setSelectedTask(null)}
          onUpdate={updateTaskData}
        />
      )}
    </div>
  );
}
