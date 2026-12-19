import React, { useState } from "react";

const ImageWithFallback = ({ src, alt, className = "", fallbackEmoji = "🧶" }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-[#F5DFD2] text-5xl ${className}`}
        role="img"
        aria-label={alt}
      >
        {fallbackEmoji}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export default ImageWithFallback;
