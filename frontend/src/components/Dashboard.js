import React, { useState, useEffect } from 'react';
import axios from 'axios';

const api = axios.create({ baseURL: "http://localhost:5000/api/v1/tasks" });

export default function Dashboard() {
  const [tasks, setTasks]     = useState([]);
  const [title, setTitle]     = useState("");
  const [editId, setEditId]   = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  const fetchTasks = async () => {
    const res = await api.get("/", { headers });
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!title.trim()) return;
    await api.post("/", { title }, { headers });
    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`/${id}`, { headers });
    fetchTasks();
  };

  const startEdit = (task) => {
    setEditId(task._id);
    setEditTitle(task.title);
  };

  const saveEdit = async (id) => {
    await api.put(`/${id}`, { title: editTitle }, { headers });
    setEditId(null);
    fetchTasks();
  };

  useEffect(() => { fetchTasks(); }, []);

  return (
    <div style={styles.container}>
      <div style={styles.box}>

        <h2 style={styles.title}>My Tasks</h2>

        {/* Add Task */}
        <div style={styles.row}>
          <input
            style={styles.input}
            placeholder="Add a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button style={styles.addBtn} onClick={addTask}>Add</button>
        </div>

        {/* Task List */}
        {tasks.length === 0 && <p style={styles.empty}>No tasks yet. Add one above!</p>}

        <ul style={styles.list}>
          {tasks.map((task) => (
            <li key={task._id} style={styles.item}>
              {editId === task._id ? (
                // Edit mode
                <div style={styles.row}>
                  <input
                    style={styles.input}
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && saveEdit(task._id)}
                  />
                  <button style={styles.saveBtn}   onClick={() => saveEdit(task._id)}>Save</button>
                  <button style={styles.cancelBtn} onClick={() => setEditId(null)}>✕</button>
                </div>
              ) : (
                // View mode
                <>
                  <span style={styles.taskTitle}>{task.title}</span>
                  <div style={styles.actions}>
                    <button style={styles.editBtn}   onClick={() => startEdit(task)}>Edit</button>
                    <button style={styles.deleteBtn} onClick={() => deleteTask(task._id)}>Delete</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}

const styles = {
  container:  { display: "flex", justifyContent: "center", alignItems: "flex-start", minHeight: "100vh", background: "#f0f2f5", padding: "3rem 1rem" },
  box:        { background: "#fff", padding: "2rem", borderRadius: "10px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", width: "100%", maxWidth: "500px" },
  title:      { margin: "0 0 1.5rem", fontSize: "22px", fontWeight: "600", textAlign: "center" },
  row:        { display: "flex", gap: "8px", marginBottom: "1rem" },
  input:      { flex: 1, padding: "10px 12px", border: "1px solid #ddd", borderRadius: "6px", fontSize: "14px", outline: "none" },
  addBtn:     { padding: "10px 16px", background: "#111", color: "#fff", border: "none", borderRadius: "6px", fontSize: "14px", cursor: "pointer" },
  list:       { listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "10px" },
  item:       { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", border: "1px solid #eee", borderRadius: "8px", background: "#fafafa" },
  taskTitle:  { fontSize: "14px", color: "#222" },
  actions:    { display: "flex", gap: "6px" },
  editBtn:    { padding: "6px 12px", background: "#fff", border: "1px solid #ddd", borderRadius: "6px", fontSize: "13px", cursor: "pointer" },
  saveBtn:    { padding: "8px 14px", background: "#111", color: "#fff", border: "none", borderRadius: "6px", fontSize: "13px", cursor: "pointer" },
  cancelBtn:  { padding: "8px 12px", background: "#fff", border: "1px solid #ddd", borderRadius: "6px", fontSize: "13px", cursor: "pointer" },
  deleteBtn:  { padding: "6px 12px", background: "#fff", border: "1px solid #fca5a5", color: "#dc2626", borderRadius: "6px", fontSize: "13px", cursor: "pointer" },
  empty:      { textAlign: "center", color: "#999", fontSize: "14px", margin: "1rem 0" },
};