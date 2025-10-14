import React from "react";

type PropertyMapLoadingProps = {
  message?: string;
};

export default function PropertyMapLoading({
  message = "Loading map...",
}: PropertyMapLoadingProps) {
  return (
    <div className="map-loading">
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <div
          style={{
            width: "20px",
            height: "20px",
            border: "2px solid #e5e7eb",
            borderTop: "2px solid #3b82f6",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
          }}
        />
        {message}
      </div>
    </div>
  );
}
