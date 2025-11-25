import React, { useContext, useState } from "react";
import API from "../api";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function IdeaCard({ idea, refresh, currentUser }) {
  const nav = useNavigate();
  const [likes, setLikes] = useState(idea.likes?.length || 0);
  const [comments, setComments] = useState(idea.comments || []);
  const { token } = useContext(AuthContext);

  const getId = u => (typeof u === 'object' && u !== null) ? (u._id || u.id) : u;
  const isOwner = currentUser && idea.user && (getId(currentUser) === getId(idea.user));

  const toggleLike = async () => {
    try {
      if (!token) return nav("/login");
      const res = await API.post(`/ideas/like/${idea._id}`);
      setLikes(res.data.likes);
    } catch (err) { console.error(err); }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this idea?")) return;
    try {
      await API.delete(`/ideas/${idea._id}`);
      refresh();
    } catch (err) {
      console.error('Delete error:', err);
      if (err.response && err.response.data && err.response.data.msg) {
        alert('Delete failed: ' + err.response.data.msg);
      } else {
        alert('Delete failed. Check console for details.');
      }
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    const text = e.target.comment.value.trim();
    if (!text) return;
    try {
      const res = await API.post(`/ideas/comment/${idea._id}`, { text });
      setComments(res.data);
      e.target.reset();
    } catch (err) { console.error(err); }
  };


  return (
    <article className="idea-card">
      <div className="idea-header">
        <strong>{idea.user?.name || "User"}</strong>
        <span className="tags">{(idea.tags || []).map(t => <span key={t} className="chip">{t}</span>)}</span>
      </div>
      <h3>{idea.title}</h3>
      <p>{idea.description}</p>
      <div className="idea-actions">
        <button className="btn" onClick={toggleLike}>Like ({likes})</button>
        <button className="btn ghost">Comment ({comments.length})</button>
        {isOwner && <Link className="btn yellow" to={`/edit/${idea._id}`}>Edit</Link>}
        {isOwner && <button className="btn red" onClick={handleDelete}>Delete</button>}
      </div>

      <div className="comments">
        {comments.map(c => <div key={c._id} className="comment"><strong>{c.user?.name || "User"}</strong> {c.text}</div>)}
        <form onSubmit={handleComment} className="comment-form">
          <input name="comment" placeholder="Add a comment..." />
          <button className="btn">Post</button>
        </form>
      </div>
    </article>
  );
}
