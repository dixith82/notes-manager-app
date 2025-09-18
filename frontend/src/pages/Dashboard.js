import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fetchNotes = async () => {
    const token = localStorage.getItem("token");
    const res = await axios.get("http://localhost:5000/api/notes", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setNotes(res.data);
  };

  const addNote = async () => {
    const token = localStorage.getItem("token");
    await axios.post(
      "http://localhost:5000/api/notes",
      { title, description },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setTitle("");
    setDescription("");
    fetchNotes();
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div>
      <h2>My Notes</h2>
      <input
        type="text"
        placeholder="Note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Note description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button onClick={addNote}>Add Note</button>

      <ul>
        {notes.map((note) => (
          <li key={note._id}>
            <strong>{note.title}</strong>: {note.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
