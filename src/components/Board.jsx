import React from 'react';
import Column from './Column';

// Добавляем onOpenTask в аргументы функции (деструктуризация)
export default function Board({ columns, tasks, onOpenTask }) {
  return (
    <div className="board">
      {columns.map(col => (
        <Column 
          key={col.id}
          config={col}
          // Передаем функцию дальше в Column
          onOpenTask={onOpenTask}
          tasks={tasks.filter(t => t.status === col.id)}
        />
      ))}
    </div>
  );
}
