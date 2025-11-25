import React, { useState, useEffect } from "react";
import API from "../api";
import { useNavigate, useParams } from "react-router-dom";
// import { AuthContext } from "../contexts/AuthContext";

export default function AddEditIdea() {
  const { id } = useParams();
  const nav = useNavigate();
  // const { token } = useContext(AuthContext);
  const [form, setForm] = useState({ title: "", description: "", tags: "", category: "" });

  useEffect(() => {
    if (id) {
      API.get(`/ideas`).then(res => {
        const existing = res.data.find(i => i._id === id);
        if (existing) setForm({ title: existing.title, description: existing.description, tags: (existing.tags || []).join(","), category: existing.category || "" });
      });
    }
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = { title: form.title, description: form.description, tags: form.tags, category: form.category };
      if (id) await API.put(`/ideas/${id}`, payload);
      else await API.post("/ideas", payload);
      nav("/dashboard");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="add-edit">
      <form className="card form-card" onSubmit={submit}>
        <h2>{id ? "Edit Idea" : "Add Idea"}</h2>
        <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Idea Title" required />
        <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Description" rows="6" />
        <input value={form.tags} onChange={e => setForm({...form, tags: e.target.value})} placeholder="tags (comma separated)" />
        <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
          <option value="">Select category</option>
          <option>Web</option>
          <option>Mobile</option>
          <option>AI</option>
          <option>Other</option>
        </select>
        <button className="btn big green" type="submit">{id ? "Update" : "Submit"}</button>
      </form>
    </div>
  );
}
