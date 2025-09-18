cat > src/services/notes.js << 'EOF'
import API from './api';

export const getNotes = () => API.get('/notes');
export const createNote = (noteData) => API.post('/notes', noteData);
export const updateNote = (id, noteData) => API.put(`/notes/${id}`, noteData);
export const deleteNote = (id) => API.delete(`/notes/${id}`);

export const getAllUsers = () => API.get('/admin/users');
export const getAllNotesAdmin = () => API.get('/admin/notes');
export const deleteNoteAdmin = (id) => API.delete(`/admin/notes/${id}`);
EOF