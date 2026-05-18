import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import axios from "axios";
import "./SavedIdeas.css";

export default function SavedIdeas() {

  const [ideas, setIdeas] = useState([]);
  const { user } = useAuth();

  const fetchIdeas = async () => {

    try {

      const res = await axios.get("http://localhost:5000/api/ideas");

      setIdeas(res.data.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {
    fetchIdeas();
  }, []);

  const updateStatus = async (id, status) => {

  try {

    await axios.put(
      `http://localhost:5000/api/ideas/${id}`,
      { status }
    );

    fetchIdeas();

  } catch (error) {

    console.log(error);
  }
};

  return (
    <div className="saved-page">

      <h1 className="saved-title">
        Saved Ideas
      </h1>

      <div className="saved-grid">

        {ideas.map((idea) => (

          <div className="saved-card" key={idea._id}>

            <h2>{idea.title}</h2>

            <p>{idea.description}</p>

            <div className="saved-info">
              <span>Quarter: {idea.quarter}</span>
              <span>Weightage: {idea.weightage}</span>
            </div>

            <div className="saved-info">
              <span>Target: {idea.target}</span>
              <span>Category: {idea.category}</span>
            </div>
            <div className="saved-status">
  Status: {idea.status}
</div>
{(user?.role === "Manager" || user?.role === "Admin") && (
<>
<button
  className="approve-btn"
  onClick={() => updateStatus(idea._id, "Approved")}
>
  Approve
</button>

<button
  className="reject-btn"
  onClick={() => updateStatus(idea._id, "Rejected")}
>
  Reject
</button>
</> 
)}

          </div>
        ))}

      </div>
    </div>
  );
}