import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Calendar, MessageSquare } from 'lucide-react';

export default function TaskCard({ task, onOpenTask }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  // Функция для открытия модалки. 
  // Мы используем stopPropagation, чтобы dnd-kit не мешал
  const handleDetailsClick = (e) => {
    e.stopPropagation();
    onOpenTask(task);
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...listeners} 
      {...attributes} 
      className="task-card"
      onDoubleClick={handleDetailsClick} /* Открытие по двойному клику для надежности */
      onClick={handleDetailsClick}      /* Или по обычному клику */
    >
      <div className="card-top">
        <h4>{task.title}</h4>
      </div>
      
      <p>{task.description}</p>
      
      <div className="card-footer">
        {task.deadline && (
          <div className="deadline-badge">
            <Calendar size={12} /> {new Date(task.deadline).toLocaleDateString()}
          </div>
        )}
        
        <div className="card-meta">
          {task.comments.length > 0 && (
            <span className="comm-count">
              <MessageSquare size={12} /> {task.comments.length}
            </span>
          )}
          {task.assignee && (
            <div 
              className="mini-avatar" 
              style={{ backgroundColor: task.assignee.color }}
              title={`Исполнитель: ${task.assignee.name}`}
            >
              {task.assignee.avatar}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
