import { useState } from 'react';

const NoteItem = ({ note, onEdit, onDelete, isAdminView = false }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setIsDeleting(true);
      try {
        await onDelete(note._id);
      } catch (error) {
        console.error('Delete error:', error);
      }
      setIsDeleting(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="note-item">
      <div className="note-header">
        <h3 className="note-title">{note.title}</h3>
        {isAdminView && (
          <span className="note-author">By: {note.user?.email}</span>
        )}
      </div>
      
      <p className="note-description">{note.description}</p>
      
      <div className="note-footer">
        <span className="note-date">{formatDate(note.createdAt)}</span>
        
        <div className="note-actions">
          <button
            onClick={() => onEdit(note)}
            className="btn btn-sm btn-outline"
            disabled={isDeleting}
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="btn btn-sm btn-danger"
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteItem;