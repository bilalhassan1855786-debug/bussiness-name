"use client";

import { useState } from "react";

interface GeneratorFormProps {
  onGenerate: (niche: string, style: string, keywords: string) => void;
  isLoading: boolean;
}

const styleOptions = [
  { value: "professional", label: "Professional", icon: "◆" },
  { value: "creative", label: "Creative", icon: "✦" },
  { value: "playful", label: "Playful", icon: "★" },
  { value: "premium", label: "Premium", icon: "◈" },
  { value: "tech", label: "Tech", icon: "⬡" },
];

const nicheExamples = [
  "Fitness & Wellness", "SaaS / Software", "Food & Restaurant",
  "Fashion & Beauty", "Finance & Fintech", "Education",
  "Travel & Tourism", "Real Estate",
];

export default function GeneratorForm({ onGenerate, isLoading }: GeneratorFormProps) {
  const [niche, setNiche] = useState("");
  const [style, setStyle] = useState("creative");
  const [keywords, setKeywords] = useState("");

  const handleSubmit = () => {
    if (!niche.trim()) return;
    onGenerate(niche, style, keywords);
  };

  return (
    <div className="glass rounded-3xl p-8 space-y-6">
      {/* Niche Input */}
      <div>
        <label
          className="block text-sm font-semibold mb-3"
          style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}
        >
          Your Business Niche *
        </label>

        {/* Quick Select Pills */}
        <div className="flex flex-wrap gap-2 mb-3">
          {nicheExamples.map((n) => (
            <button
              key={n}
              onClick={() => setNiche(n)}
              className="text-xs px-3 py-1.5 rounded-full transition-all duration-200"
              style={{
                background: niche === n ? "rgba(124,106,247,0.2)" : "var(--surface2)",
                border: `1px solid ${niche === n ? "var(--accent)" : "var(--border)"}`,
                color: niche === n ? "var(--accent)" : "var(--muted)",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              {n}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={niche}
          onChange={(e) => setNiche(e.target.value)}
          placeholder="Or type your own niche e.g. 'AI-powered pet care'"
          className="input-field w-full rounded-xl px-4 py-3 text-sm"
          style={{ fontFamily: "DM Sans, sans-serif" }}
        />
      </div>

      {/* Style Selection */}
      <div>
        <label
          className="block text-sm font-semibold mb-3"
          style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}
        >
          Name Style
        </label>
        <div className="grid grid-cols-5 gap-2">
          {styleOptions.map((s) => (
            <button
              key={s.value}
              onClick={() => setStyle(s.value)}
              className="py-3 px-2 rounded-xl text-center transition-all duration-200 flex flex-col items-center gap-1"
              style={{
                background: style === s.value ? "rgba(124,106,247,0.15)" : "var(--surface2)",
                border: `1px solid ${style === s.value ? "var(--accent)" : "var(--border)"}`,
                color: style === s.value ? "var(--accent)" : "var(--muted)",
              }}
            >
              <span className="text-lg">{s.icon}</span>
              <span className="text-xs font-medium" style={{ fontFamily: "Syne, sans-serif" }}>
                {s.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Keywords (Optional) */}
      <div>
        <label
          className="block text-sm font-semibold mb-2"
          style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}
        >
          Keywords{" "}
          <span className="font-normal text-xs" style={{ color: "var(--muted)" }}>
            (optional)
          </span>
        </label>
        <input
          type="text"
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
          placeholder="e.g. fast, smart, green, bold..."
          className="input-field w-full rounded-xl px-4 py-3 text-sm"
          style={{ fontFamily: "DM Sans, sans-serif" }}
        />
      </div>

      {/* Generate Button */}
      <button
        onClick={handleSubmit}
        disabled={isLoading || !niche.trim()}
        className="btn-primary w-full py-4 rounded-2xl font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
        style={{ fontFamily: "Syne, sans-serif", fontSize: "1rem", letterSpacing: "0.02em" }}
      >
        <span>
          {isLoading ? "Generating Names..." : "✦ Generate Business Names"}
        </span>
      </button>
    </div>
  );
}