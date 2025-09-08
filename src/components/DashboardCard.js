// src/components/DashboardCard.js
import React from "react";
import "./DashboardCard.css";

const DashboardCard = ({ title, icon, onClick }) => {
  return (
    <div className="dashboard-card" onClick={onClick}>
      <div className="dashboard-icon">{icon}</div>
      <h3>{title}</h3>
    </div>
  );
};

export default DashboardCard;