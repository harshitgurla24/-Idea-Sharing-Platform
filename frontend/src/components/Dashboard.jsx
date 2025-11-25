import React, { useEffect, useState, useContext } from "react";
import API from "../api";
import IdeaCard from "./IdeaCard";
import { AuthContext } from "../contexts/AuthContext";

export default function Dashboard() {
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  const load = async () => {
    setLoading(true);
    try {
      const res = await API.get("/ideas");
      setIdeas(res.data);
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <ul>
          <li> <a href="/ideas">All Ideas</a></li>
          <li>My Ideas</li>
          <li><a href="/add">Add New</a></li>
          <li>Profile</li>
        </ul>
      </aside>

      <section className="feed">
        {loading ? <p>Loading...</p> : (
          ideas.length === 0 ? <div className="empty">No ideas yet. Be the first one to add!</div> :
          ideas.map(i => <IdeaCard key={i._id} idea={i} refresh={load} currentUser={user} />)
        )}
      </section>

      <aside className="rightbar">
        <h3>Trending</h3>
        <p>Top Contributors</p>
      </aside>
    </div>
  );
}
