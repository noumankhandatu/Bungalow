import React from "react";

export default function PropertyMapEmpty() {
  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        background: "rgba(255, 255, 255, 0.9)",
        padding: "16px 24px",
        borderRadius: "8px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        fontSize: "14px",
        color: "#6b7280",
        textAlign: "center",
      }}
    >
      📍 No properties available on the map
    </div>
  );
}
