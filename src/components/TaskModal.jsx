import React, { useState } from 'react';
import { X, Send, UserPlus } from 'lucide-react';

export default function TaskModal({ task, users, currentUser, onClose, onUpdate }) {
  const [commentText, setCommentText] = useState('');

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment = {
      id: Date.now(),
      author: currentUser.name,
      text: commentText,
      time: new Date().toLocaleString()
    };

    onUpdate(task.id, { comments: [...task.comments, newComment] });
    setCommentText('');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}><X /></button>
        
        <h2>{task.title}</h2>
        <p className="modal-desc">{task.description}</p>

        <div className="assignee-section">
          <label><UserPlus size={16} /> Исполнитель:</label>
          <select 
            value={task.assignee?.id} 
            onChange={(e) => {
              const user = users.find(u => u.id === parseInt(e.target.value));
              onUpdate(task.id, { assignee: user });
            }}
          >
            {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
          </select>
        </div>

        <div className="comments-area">
          <h3>Комментарии ({task.comments.length})</h3>
          <div className="comments-list">
            {task.comments.map(c => (
              <div key={c.id} className="comment-item">
                <div className="comment-meta"><b>{c.author}</b> <span>{c.time}</span></div>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
          
          <form className="comment-form" onSubmit={handleAddComment}>
            <input 
              value={commentText} 
              onChange={e => setCommentText(e.target.value)}
              placeholder="Написать комментарий..."
            />
            <button type="submit"><Send size={18} /></button>
          </form>
        </div>
      </div>
    </div>
  );
}
