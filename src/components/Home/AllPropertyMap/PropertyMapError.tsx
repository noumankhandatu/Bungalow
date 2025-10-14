import React from "react";

type PropertyMapErrorProps = {
  error: string;
  onRetry?: () => void;
};

export default function PropertyMapError({
  error,
  onRetry,
}: PropertyMapErrorProps) {
  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="map-error">
      <div className="map-error-icon">⚠️</div>
      <div>{error}</div>
      <button
        onClick={handleRetry}
        style={{
          marginTop: "8px",
          padding: "8px 16px",
          backgroundColor: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "14px",
        }}
      >
        Try Again
      </button>
    </div>
  );
}
