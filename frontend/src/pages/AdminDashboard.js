import { useState, useEffect } from 'react';
import { getAllUsers, getAllNotesAdmin, deleteNoteAdmin } from '../services/notes';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [notes, setNotes] = useState([]);
  const [activeTab, setActiveTab] = useState('users');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [usersResponse, notesResponse] = await Promise.all([
        getAllUsers(),
        getAllNotesAdmin()
      ]);
      setUsers(usersResponse.data);
      setNotes(notesResponse.data);
    } catch (err) {
      console.error('Admin fetch error:', err);
      alert('Failed to fetch admin data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteNote = async (noteId) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await deleteNoteAdmin(noteId);
        setNotes(notes.filter(note => note._id !== noteId));
        alert('Note deleted successfully');
      } catch (err) {
        console.error('Admin delete error:', err);
        alert('Failed to delete note');
      }
    }
  };

  if (isLoading) {
    return <div className="loading">Loading admin data...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="container">
        <h1>Admin Dashboard</h1>
        
        <div className="admin-tabs">
          <button 
            className={activeTab === 'users' ? 'active' : ''}
            onClick={() => setActiveTab('users')}
          >
            Users ({users.length})
          </button>
          <button 
            className={activeTab === 'notes' ? 'active' : ''}
            onClick={() => setActiveTab('notes')}
          >
            All Notes ({notes.length})
          </button>
        </div>

        {activeTab === 'users' && (
          <div className="admin-section">
            <h2>Registered Users</h2>
            <div className="users-list">
              {users.map(user => (
                <div key={user._id} className="user-item">
                  <div className="user-info">
                    <strong>{user.email}</strong>
                    <span>Joined: {new Date(user.createdAt).toLocaleDateString()}</span>
                    {user.isAdmin && <span className="admin-badge">Admin</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="admin-section">
            <h2>All Notes</h2>
            <div className="admin-notes-grid">
              {notes.map(note => (
                <div key={note._id} className="admin-note-item">
                  <h4>{note.title}</h4>
                  <p>{note.description}</p>
                  <div className="note-meta">
                    <span>By: {note.user?.email}</span>
                    <span>Created: {new Date(note.createdAt).toLocaleDateString()}</span>
                  </div>
                  <button
                    onClick={() => handleDeleteNote(note._id)}
                    className="btn btn-sm btn-danger"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;