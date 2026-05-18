const API = "http://localhost:5000/api/ideas";

export const generateIdea = async (category) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API}/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ category }),
  });

  return res.json();
};

export const saveIdea = async (ideaData) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API}/save`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(ideaData),
  });

  return res.json();
};