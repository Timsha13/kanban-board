import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import TaskCard from './TaskCard';

// 1. Обязательно должна быть эта строка начала функции:
export default function Column({ config, tasks, onOpenTask }) {
  
  const { setNodeRef, isOver } = useDroppable({ id: config.id });

  // 2. Return должен быть строго ВНУТРИ фигурных скобок функции
  return (
    <div 
      ref={setNodeRef} 
      className={`column ${tasks.length > config.limit ? 'limit-alert' : ''} ${isOver ? 'drag-over' : ''}`}
    >
      <div className="col-header">
        <h3>{config.title} <span className="count">{tasks.length}/{config.limit}</span></h3>
      </div>
      <div className="task-list">
        {tasks.map(task => (
          <TaskCard 
            key={task.id} 
            task={task} 
            onOpenTask={onOpenTask} 
          />
        ))}
      </div>
    </div>
  );
} // 3. И эта закрывающая скобка в самом конце
