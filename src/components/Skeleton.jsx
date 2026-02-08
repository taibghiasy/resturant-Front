import React from "react";

const Skeleton = ({ width = "100%", height = "20px", className = "rounded-md mb-2" }) => {
  return (
    <div
      className={`bg-gray-700 relative overflow-hidden ${className}`}
      style={{ width, height }}
    >
      <div className="absolute inset-0  from-gray-700 via-gray-600 to-gray-700 animate-shimmer"></div>
    </div>
  );
};

export default Skeleton;
