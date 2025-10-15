// PreviewCard.jsx
import React from "react";
import "../App.css";

function PreviewCard({ userData }) {
  return (
    <div className="card">
      <h2>Preview Card</h2>
      <p><strong>Name:</strong> {userData.name || "N/A"}</p>
      <p><strong>Email:</strong> {userData.email || "N/A"}</p>
      <p><strong>Age:</strong> {userData.age || "N/A"}</p>
      <p><strong>Gender:</strong> {userData.gender || "N/A"}</p>
    </div>
  );
}

export default PreviewCard;
