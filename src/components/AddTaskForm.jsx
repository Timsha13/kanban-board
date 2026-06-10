import React, { useState } from 'react';

export default function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.length < 3) return alert('Название минимум 3 символа');
    onAdd(title, desc, date);
    setTitle(''); setDesc(''); setDate('');
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input placeholder="Название" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Описание" value={desc} onChange={e => setDesc(e.target.value)} />
      <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      <button type="submit">Создать</button>
    </form>
  );
}
