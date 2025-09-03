import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch notes
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = () => {
    axios.get("http://localhost:8080/api/notes")
      .then(res => setNotes(res.data))
      .catch(err => console.error(err));
  };

  // Add or Update note
  const saveNote = () => {
    if (editId) {
      axios.put(`http://localhost:8080/api/notes/${editId}`, { title, content })
        .then(() => {
          fetchNotes();
          setTitle("");
          setContent("");
          setEditId(null);
        });
    } else {
      axios.post("http://localhost:8080/api/notes", { title, content })
        .then(() => {
          fetchNotes();
          setTitle("");
          setContent("");
        });
    }
  };

  // Delete note
  const deleteNote = (id) => {
    axios.delete(`http://localhost:8080/api/notes/${id}`)
      .then(() => fetchNotes());
  };

  // Edit note
  const editNote = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note.id);
  };

  // Share note
  const shareNote = (id) => {
    const url = `${window.location.origin}/notes/${id}`;
    navigator.clipboard.writeText(url);
    alert("Note URL copied: " + url);
  };

  return (
    <div className="app-container">
      <h1>Notes App</h1>

      <input
        type="text"
        placeholder="Enter title..."
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Enter content..."
        value={content}
        onChange={e => setContent(e.target.value)}
      />
      <button
        className={editId ? "update-btn" : "add-btn"}
        onClick={saveNote}
      >
        {editId ? "Update Note" : "Add Note"}
      </button>

      <h2>All Notes</h2>
      {notes.map(note => (
        <div key={note.id} className="note-card">
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <button className="update-btn" onClick={() => editNote(note)}>Edit</button>
          <button className="delete-btn" onClick={() => deleteNote(note.id)}>Delete</button>
           <button className="add-btn" onClick={() => shareNote(note.id)}>Share</button>
        </div>
      ))}
    </div>
  );
}

export default App;
