import React, { useEffect, useState } from "react";

interface Position {
  x: number;
  y: number;
}

const CrosshairCursor: React.FC = () => {
  const [pos, setPos] = useState<Position>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        pointerEvents: "none", // Let clicks pass through
        width: "100%",
        height: "100%",
        zIndex: 9999,
      }}
    >
      {/* Vertical line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: `${pos.x}px`,
          width: "1px",
          height: "100%",
          background: "rgba(0, 0, 0, 0.6)",
        }}
      />
      {/* Horizontal line */}
      <div
        style={{
          position: "absolute",
          top: `${pos.y}px`,
          left: 0,
          width: "100%",
          height: "1px",
          background: "rgba(0, 0, 0, 0.6)",
        }}
      />
      {/* Center square */}
      <div
        style={{
          position: "absolute",
          top: `${pos.y - 4}px`,
          left: `${pos.x - 4}px`,
          width: "8px",
          height: "8px",
          border: "1px solid rgba(0, 0, 0, 0.8)",
          background: "white",
        }}
      />
    </div>
  );
};

export default CrosshairCursor;
