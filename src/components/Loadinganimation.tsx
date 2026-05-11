"use client";

export default function LoadingAnimation() {
  const steps = [
    "Analyzing your niche...",
    "Generating creative names...",
    "Crafting taglines...",
    "Checking uniqueness...",
  ];

  return (
    <div className="flex flex-col items-center justify-center py-24 gap-8">
      {/* Spinner */}
      <div className="relative w-20 h-20">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            border: "2px solid var(--border)",
          }}
        />
        <div
          className="absolute inset-0 rounded-full animate-spin"
          style={{
            border: "2px solid transparent",
            borderTopColor: "var(--accent)",
            borderRightColor: "var(--accent3)",
          }}
        />
        <div
          className="absolute inset-3 rounded-full animate-spin"
          style={{
            border: "2px solid transparent",
            borderTopColor: "var(--accent2)",
            animationDirection: "reverse",
            animationDuration: "1.5s",
          }}
        />
        <div
          className="absolute inset-0 flex items-center justify-center text-lg"
        >
          ✦
        </div>
      </div>

      {/* Loading dots */}
      <div className="flex gap-2">
        <div className="loading-dot w-2 h-2 rounded-full" style={{ background: "var(--accent)" }} />
        <div className="loading-dot w-2 h-2 rounded-full" style={{ background: "var(--accent3)" }} />
        <div className="loading-dot w-2 h-2 rounded-full" style={{ background: "var(--accent2)" }} />
      </div>

      {/* Steps */}
      <div className="text-center space-y-2">
        {steps.map((step, i) => (
          <p
            key={step}
            className="text-sm"
            style={{
              color: "var(--muted)",
              opacity: 0,
              animation: `fadeUp 0.4s ease forwards`,
              animationDelay: `${i * 0.4}s`,
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            {step}
          </p>
        ))}
      </div>
    </div>
  );
}