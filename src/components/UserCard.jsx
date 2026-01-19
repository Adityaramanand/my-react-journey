import React from "react";
export default function UserCard({ name, role }) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
      <h3>{name}</h3>
      <p>ROLE: {role}</p>
    </div>
  );
}