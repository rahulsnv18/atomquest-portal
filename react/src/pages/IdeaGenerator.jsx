import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../pages/IdeaGenerator.css";

const categories = [
  "HealthTech", "EdTech", "FinTech", "E-Commerce", "Social Media",
  "Productivity", "AI/ML", "Gaming", "Environment", "Web3",
];

export default function IdeaGenerator() {
  const [category, setCategory] = useState("");
  const [custom, setCustom] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [quarter, setQuarter] = useState("");
  const [weightage, setWeightage] = useState("");
  const [target, setTarget] = useState("");
  const [savedIdeas, setSavedIdeas] = useState([]);
  const [aiIdea, setAiIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [planned, setPlanned] = useState("");
  const [achieved, setAchieved] = useState("");

  const activeCategory = custom.trim() || category;

const fetchGoals = async () => {
  try {

    const response = await axios.get(
      "http://localhost:5000/api/ideas"
    );

    setSavedIdeas(response.data.data);

  } catch (err) {

    console.log(err);
  }
};
useEffect(() => {
  const loadGoals = async () => {
    await fetchGoals();
  };

  loadGoals();
}, []);
  const generateIdea = async () => {

  if (!activeCategory) {
    setError("Please select or enter a category");
    return;
  }

  try {

    setLoading(true);
    setError("");

    const response = await axios.post(
      "http://localhost:5000/api/ai/generate",
      {
        category: activeCategory,
      }
    );

    setAiIdea(response.data.idea);

  } catch (err) {

    console.log(err);

    setError("Failed to generate AI idea");

  } finally {

    setLoading(false);
  }

  };

  const handleDeleteGoal = async (id) => {
  try {

    await axios.delete(
      `http://localhost:5000/api/ideas/${id}`
    );

    setSavedIdeas(
      savedIdeas.filter((idea) => idea._id !== id)
    );

    alert("Goal Deleted");

  } catch (err) {

    console.log(err);

    alert("Failed to delete");
  }
};

    const handleApproveGoal = async (id) => {

  try {

    const updatedGoals = savedIdeas.map((idea) =>
      idea._id === id
        ? { ...idea, approved: true }
        : idea
    );

    setSavedIdeas(updatedGoals);

    alert("Goal Approved!");

  } catch (err) {

    console.log(err);
  }
};

  const handleSaveGoal = async () => {
  try {

        if (savedIdeas.length >= 8) {
  alert("Maximum 8 goals allowed");
  return;
}

if (Number(weightage) < 10) {
  alert("Minimum weightage is 10%");
  return;
}

const totalWeightage =
  savedIdeas.reduce(
    (sum, idea) =>
      sum + Number(idea.weightage),
    0
  ) + Number(weightage);

if (totalWeightage > 100) {
  alert("Total weightage cannot exceed 100%");
  return;
}

    const response = await axios.post(
      "http://localhost:5000/api/ideas",
      {
        title,
        description,
        quarter,
        weightage,
        target,
        planned,
        achieved,

        status:
    Number(achieved) >= Number(planned)
      ? "Completed"
      : Number(achieved) > 0
      ? "In Progress"
      : "Pending",

        category: custom || category,
      }
    );

    alert("Goal Saved Successfully!");

    setSavedIdeas([
      ...savedIdeas,
      {
        title,
        description,
        quarter,
        weightage,
        target,
        planned,
        achieved,

        status:
            achieved >= planned
                ? "Completed"
                : achieved >= planned / 2
                ? "In Progress"
                : "Pending",

        category: custom || category,
      },
    ]);

    setError("");

  } catch (err) {

    console.log(err);

    setError(
      err.response?.data?.message || "Failed to save goal"
    );
  }
};

const completedGoals = savedIdeas.filter(
  (idea) =>
    idea.planned > 0 &&
    Math.round(
      (idea.achieved / idea.planned) * 100
    ) >= 100
).length;

const inProgressGoals = savedIdeas.filter(
  (idea) =>
    idea.planned > 0 &&
    Math.round(
      (idea.achieved / idea.planned) * 100
    ) >= 50 &&
    Math.round(
      (idea.achieved / idea.planned) * 100
    ) < 100
).length;

const pendingGoals = savedIdeas.filter(
  (idea) =>
    idea.planned > 0 &&
    Math.round(
      (idea.achieved / idea.planned) * 100
    ) < 50
).length;

const chartData = [
  {
    name: "Completed",
    value: completedGoals,
  },
  {
    name: "In Progress",
    value: inProgressGoals,
  },
  {
    name: "Pending",
    value: pendingGoals,
  },
];

const COLORS = [
  "#22c55e",
  "#eab308",
  "#ef4444",
];

  return (
    <div className="ig-page">
      {/* NAV */}
      <nav className="ig-nav">
        <button className="ig-back" onClick={() => navigate("/dashboard")}>← Dashboard</button>
        <span className="ig-nav-title">✦ Idea Generator</span>
        <span />
      </nav>

      <div className="ig-body">
        {/* HEADER */}
        <div className="ig-header">
          <div className="ig-label">Powered by Gemini AI</div>
          <h1>Generate Your<br /><em>Next Big Idea.</em></h1>
          <p>Pick a domain, describe a problem, and let AI architect your vision.</p>
        </div>

        {/* INPUT SECTION */}
        <div className="ig-input-section">
          <p className="ig-hint">Quick pick:</p>
          <div className="ig-chips">
            {categories.map((c) => (
              <button
                key={c}
                className={`ig-chip ${category === c && !custom ? "active" : ""}`}
                onClick={() => {
                    setCategory(c);
                    setCustom("");
                }}
              >
                {category === c ? "✓" + c : c}
              </button>
            ))}
          </div>

          <div className="ig-custom-row">
            <input
              className="ig-input"
              placeholder="Or describe your own problem / category..."
              value={custom}
              onChange={(e) => { setCustom(e.target.value); setCategory(""); }}
            />
            <button
                className="ig-generate-btn"
                onClick={handleSaveGoal}
            >
                Save Goal
            </button>
            <button
  className="ig-generate-btn"
  onClick={generateIdea}
  style={{ marginLeft: "10px" }}
>
  {loading ? "Generating..." : "Generate AI"}
</button>

          </div>

          {error && <p className="ig-error">{error}</p>}
          {aiIdea && (
  <div
    style={{
      background: "#111827",
      padding: "20px",
      borderRadius: "12px",
      marginTop: "20px",
      color: "white",
      whiteSpace: "pre-wrap",
    }}
  >
    <h2>AI Generated Idea</h2>

    <p>{aiIdea}</p>
  </div>
)}

        <div
  style={{
    display: "flex",
    justifyContent: "center",
    marginTop: "30px",
  }}
>
  <PieChart width={400} height={300}>
    <Pie
      data={chartData}
      cx="50%"
      cy="50%"
      outerRadius={100}
      dataKey="value"
      label
    >
      {chartData.map((entry, index) => (
        <Cell
          key={`cell-${index}`}
          fill={COLORS[index % COLORS.length]}
        />
      ))}
    </Pie>

    <Tooltip />

    <Legend />
  </PieChart>
</div>

  {savedIdeas.map((idea, index) => (
  <div
    key={index}
    style={{
      background: "#111827",
      padding: "15px",
      borderRadius: "10px",
      marginBottom: "15px",
      color: "white",
    }}
  >
    <h3>{idea.title}</h3>

    <p>{idea.description}</p>

    <p>
      <strong>Quarter:</strong> {idea.quarter}
    </p>

    <p>
      <strong>Weightage:</strong> {idea.weightage}
    </p>

    <p>
      <strong>Target:</strong> {idea.target}
    </p>

    <p>
      <strong>Planned:</strong> {idea.planned}%
    </p>

    <p>
      <strong>Achieved:</strong> {idea.achieved}%
    </p>

    <p>
      <strong>Completion:</strong>{" "}
      {idea.planned > 0
        ? Math.round(
            (idea.achieved / idea.planned) * 100
          )
        : 0}
      %
    </p>

    <div
      style={{
        width: "100%",
        background: "#374151",
        borderRadius: "10px",
        height: "10px",
        marginTop: "8px",
      }}
    >
      <div
        style={{
          width: `${
            idea.planned > 0
              ? Math.round(
                  (idea.achieved / idea.planned) * 100
                )
              : 0
          }%`,
          background: "#22c55e",
          height: "100%",
          borderRadius: "10px",
        }}
      />
    </div>

    <p>
      <strong>Status:</strong>{" "}
      {idea.planned > 0
        ? Math.round(
            (idea.achieved / idea.planned) * 100
          ) >= 100
          ? "Completed"
          : Math.round(
              (idea.achieved / idea.planned) * 100
            ) >= 50
          ? "In Progress"
          : "Pending"
        : "Pending"}
    </p>

    <div
      style={{
        width: "100%",
        background: "#374151",
        borderRadius: "10px",
        height: "10px",
        marginTop: "10px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${
            idea.planned > 0
              ? Math.min(
                  (idea.achieved / idea.planned) * 100,
                  100
                )
              : 0
          }%`,
          background:
            idea.planned > 0 &&
            Math.round(
              (idea.achieved / idea.planned) * 100
            ) >= 100
              ? "#22c55e"
              : idea.planned > 0 &&
                Math.round(
                  (idea.achieved / idea.planned) * 100
                ) >= 50
              ? "#eab308"
              : "#ef4444",
          height: "100%",
          transition: "0.5s",
        }}
      />
    </div>

    <p>
      <strong>Category:</strong> {idea.category}
    </p>

    <br />

    <button
      onClick={() => handleDeleteGoal(idea._id)}
      style={{
        marginTop: "10px",
        background: "#dc2626",
        color: "white",
        border: "none",
        padding: "8px 14px",
        borderRadius: "8px",
        cursor: "pointer",
      }}
    >
      Delete Goal
    </button>

    <button
      onClick={() => handleApproveGoal(idea._id)}
      style={{
        marginTop: "10px",
        background: "#22c55e",
        color: "white",
        border: "none",
        padding: "8px 14px",
        borderRadius: "8px",
        cursor: "pointer",
        marginLeft: "10px",
      }}
    >
      Approve Goal
    </button>
  </div>
))}

<input
  className="ig-input"
  placeholder="Goal Title"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
/>

<input
  className="ig-input"
  placeholder="Description"
  value={description}
  onChange={(e) => setDescription(e.target.value)}
/>

<input
  className="ig-input"
  placeholder="Quarter"
  value={quarter}
  onChange={(e) => setQuarter(e.target.value)}
/>

<input
  className="ig-input"
  placeholder="Weightage"
  value={weightage}
  onChange={(e) => setWeightage(e.target.value)}
/>

<input
  className="ig-input"
  placeholder="Target"
  value={target}
  onChange={(e) => setTarget(e.target.value)}
/>

<input
  className="ig-input"
  placeholder="Planned %"
  value={planned}
  onChange={(e) => setPlanned(e.target.value)}
/>

<input
  className="ig-input"
  placeholder="Achieved %"
  value={achieved}
  onChange={(e) => setAchieved(e.target.value)}
/>

</div>
</div>
</div>

 );
}