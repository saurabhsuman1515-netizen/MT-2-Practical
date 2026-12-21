import { useEffect, useMemo, useState } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const emptyForm = { name: '', age: '', course: '', branch: '' };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadStudents() {
    setLoading(true);
    try {
      const response = await fetch(`${API}/students`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not load students');
      setStudents(data);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  useEffect(() => { loadStudents(); }, []);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submitForm(event) {
    event.preventDefault();
    setMessage(''); setError('');
    const payload = { ...form, age: Number(form.age) };
    try {
      const response = await fetch(`${API}/students${editingId ? `/${editingId}` : ''}`, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Request failed');
      setMessage(editingId ? 'Student updated successfully.' : 'Student added successfully.');
      setForm(emptyForm); setEditingId(null); await loadStudents();
    } catch (err) { setError(err.message); }
  }

  function startEdit(student) {
    setForm({ name: student.name, age: String(student.age), course: student.course, branch: student.branch });
    setEditingId(student._id);
    setMessage(''); setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function deleteStudent(id) {
    if (!window.confirm('Delete this student record?')) return;
    setMessage(''); setError('');
    try {
      const response = await fetch(`${API}/students/${id}`, { method: 'DELETE' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Delete failed');
      setMessage('Student deleted successfully.');
      if (editingId === id) { setEditingId(null); setForm(emptyForm); }
      await loadStudents();
    } catch (err) { setError(err.message); }
  }

  const filtered = useMemo(() => students.filter(s =>
    [s.name, s.course, s.branch, String(s.age)].join(' ').toLowerCase().includes(search.toLowerCase())
  ), [students, search]);

  return <main className="page">
    <header className="topbar"><div className="brand"><span className="brand-icon">S</span><div><strong>StudentDesk</strong><small>STUDENT MANAGEMENT SYSTEM</small></div></div><span className="api-status">● API connected</span></header>
    <section className="intro"><div><p className="eyebrow">SET A · CRUD APPLICATION</p><h1>Student Management</h1><p className="sub">Manage student records in one simple dashboard.</p></div><div className="total"><strong>{students.length}</strong><span>Total students</span></div></section>
    {message && <div className="alert success">{message}</div>}
    {error && <div className="alert danger">{error}</div>}
    <section className="panel">
      <div className="panel-heading"><div><h2>{editingId ? 'Update student' : 'Add a student'}</h2><p>Enter the student details below.</p></div>{editingId && <button className="text-button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel edit</button>}</div>
      <form onSubmit={submitForm} className="form-grid">
        <label>Full name<input name="name" value={form.name} onChange={updateField} placeholder="e.g. Rahul Sharma" required /></label>
        <label>Age<input name="age" type="number" min="1" value={form.age} onChange={updateField} placeholder="e.g. 20" required /></label>
        <label>Course<input name="course" value={form.course} onChange={updateField} placeholder="e.g. B.Tech" required /></label>
        <label>Branch<input name="branch" value={form.branch} onChange={updateField} placeholder="e.g. Computer Science" required /></label>
        <div className="form-actions"><button className="primary" type="submit">{editingId ? 'Save changes' : '+ Add student'}</button></div>
      </form>
    </section>
    <section className="panel records">
      <div className="panel-heading records-heading"><div><h2>Student records</h2><p>View, edit or remove saved records.</p></div><input className="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search students..." /></div>
      {loading ? <p className="empty">Loading student records...</p> : filtered.length === 0 ? <p className="empty">No student records found. Add a student to get started.</p> :
      <div className="table-wrap"><table><thead><tr><th>STUDENT</th><th>AGE</th><th>COURSE</th><th>BRANCH</th><th>ACTIONS</th></tr></thead><tbody>
        {filtered.map(student => <tr key={student._id}><td><strong>{student.name}</strong><small className="id">{student._id}</small></td><td>{student.age}</td><td>{student.course}</td><td>{student.branch}</td><td><div className="actions"><button onClick={() => startEdit(student)} className="edit">Edit</button><button onClick={() => deleteStudent(student._id)} className="delete">Delete</button></div></td></tr>)}
      </tbody></table></div>}
    </section>
    <footer>StudentDesk <span>·</span> React + Express + MongoDB Atlas</footer>
  </main>;
}
