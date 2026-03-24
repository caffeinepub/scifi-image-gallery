export function HudDecor() {
  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 1 }}>
      {/* Top-left corner */}
      <div className="absolute top-4 left-4">
        <div
          className="w-8 h-8 border-t-2 border-l-2"
          style={{ borderColor: "oklch(0.85 0.15 198 / 40%)" }}
        />
      </div>
      {/* Top-right corner */}
      <div className="absolute top-4 right-4">
        <div
          className="w-8 h-8 border-t-2 border-r-2"
          style={{ borderColor: "oklch(0.85 0.15 198 / 40%)" }}
        />
      </div>
      {/* Bottom-left corner */}
      <div className="absolute bottom-4 left-4">
        <div
          className="w-8 h-8 border-b-2 border-l-2"
          style={{ borderColor: "oklch(0.85 0.15 198 / 40%)" }}
        />
      </div>
      {/* Bottom-right corner */}
      <div className="absolute bottom-4 right-4">
        <div
          className="w-8 h-8 border-b-2 border-r-2"
          style={{ borderColor: "oklch(0.85 0.15 198 / 40%)" }}
        />
      </div>
      {/* Horizontal scan line overlay */}
      <div
        className="absolute inset-x-0 h-px opacity-20"
        style={{
          top: "72px",
          background:
            "linear-gradient(90deg, transparent, oklch(0.85 0.15 198), transparent)",
        }}
      />
    </div>
  );
}
