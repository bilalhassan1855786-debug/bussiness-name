"use client";

import { BusinessNameResult } from "@/lib/types";
import { useState } from "react";

interface NameCardProps {
  result: BusinessNameResult;
  index: number;
}

const categoryIcons: Record<string, string> = {
  creative: "✦",
  professional: "◆",
  playful: "★",
  premium: "◈",
  tech: "⬡",
};

export default function NameCard({ result, index }: NameCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.name);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="name-card glass rounded-2xl p-5 card-hover relative group"
      style={{
        animationDelay: `${index * 0.05}s`,
        animation: "fadeUp 0.5s ease forwards",
        opacity: 0,
      }}
    >
      {/* Number */}
      <span
        className="absolute top-4 right-4 text-xs font-bold opacity-20"
        style={{ fontFamily: "Syne, sans-serif", color: "var(--accent)" }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Category Badge */}
      <div className="mb-3">
        <span className={`category-badge cat-${result.category}`}>
          {categoryIcons[result.category]} {result.category}
        </span>
      </div>

      {/* Business Name */}
      <h3
        className="text-2xl font-bold mb-1 tracking-tight"
        style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}
      >
        {result.name}
      </h3>

      {/* Tagline */}
      <p className="text-sm mb-3" style={{ color: "var(--muted)" }}>
        "{result.tagline}"
      </p>

      {/* Domain */}
      <div
        className="flex items-center gap-2 mb-3 py-2 px-3 rounded-lg"
        style={{ background: "rgba(124,106,247,0.08)", border: "1px solid rgba(124,106,247,0.15)" }}
      >
        <span className="text-xs" style={{ color: "var(--accent)" }}>🌐</span>
        <span className="text-xs font-mono" style={{ color: "var(--accent)" }}>
          {result.domain}
        </span>
      </div>

      {/* Reason */}
      <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
        {result.reason}
      </p>

      {/* Copy Button */}
      <button
        onClick={handleCopy}
        className="copy-btn absolute bottom-4 right-4 text-xs px-3 py-1.5 rounded-lg font-medium"
        style={{
          background: copied ? "rgba(106,247,200,0.15)" : "rgba(124,106,247,0.15)",
          border: `1px solid ${copied ? "rgba(106,247,200,0.3)" : "rgba(124,106,247,0.3)"}`,
          color: copied ? "var(--accent3)" : "var(--accent)",
          fontFamily: "Syne, sans-serif",
        }}
      >
        {copied ? "✓ Copied!" : "Copy"}
      </button>
    </div>
  );
}