"use client";

import { useState } from "react";
import GeneratorForm from "@/components/GeneratorForm";
import NameCard from "@/components/NameCard";
import LoadingAnimation from "@/components/LoadingAnimation";
import { BusinessNameResult } from "@/lib/types";

export default function Home() {
  const [results, setResults] = useState<BusinessNameResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [hasGenerated, setHasGenerated] = useState(false);

  const handleGenerate = async (niche: string, style: string, keywords: string) => {
    setIsLoading(true);
    setError("");
    setFilter("all");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ niche, style, keywords }),
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResults(data.names);
      setHasGenerated(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const categories = ["all", "creative", "professional", "playful", "premium", "tech"];
  const filtered = filter === "all" ? results : results.filter((r) => r.category === filter);

  return (
    <>
      <div className="bg-mesh" />

      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <header className="text-center pt-16 pb-10 px-4">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: "rgba(124,106,247,0.1)", border: "1px solid rgba(124,106,247,0.2)" }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--accent3)" }} />
            <span className="text-xs font-semibold" style={{ fontFamily: "Syne, sans-serif", color: "var(--accent3)", letterSpacing: "0.1em" }}>
              AI POWERED
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight leading-none">
            <span style={{ color: "var(--text)" }}>Name</span>
            <span className="shimmer-text">Forge</span>
          </h1>

          <p className="text-base md:text-lg max-w-md mx-auto leading-relaxed"
            style={{ color: "var(--muted)", fontFamily: "DM Sans, sans-serif" }}>
            Drop your niche. Get{" "}
            <span style={{ color: "var(--text)" }}>12 AI-crafted business names</span>{" "}
            with taglines, domains & more.
          </p>
        </header>

        {/* Main Layout */}
        <main className="max-w-6xl mx-auto px-4 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Form (sticky) */}
            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-8">
                <GeneratorForm onGenerate={handleGenerate} isLoading={isLoading} />

                {/* Stats */}
                {hasGenerated && !isLoading && (
                  <div
                    className="mt-4 glass rounded-2xl p-4 grid grid-cols-3 gap-3 text-center"
                    style={{ animation: "fadeUp 0.5s ease forwards" }}
                  >
                    <div>
                      <div className="text-2xl font-black" style={{ fontFamily: "Syne, sans-serif", color: "var(--accent)" }}>
                        {results.length}
                      </div>
                      <div className="text-xs" style={{ color: "var(--muted)" }}>Names</div>
                    </div>
                    <div>
                      <div className="text-2xl font-black" style={{ fontFamily: "Syne, sans-serif", color: "var(--accent3)" }}>
                        {new Set(results.map(r => r.category)).size}
                      </div>
                      <div className="text-xs" style={{ color: "var(--muted)" }}>Styles</div>
                    </div>
                    <div>
                      <div className="text-2xl font-black" style={{ fontFamily: "Syne, sans-serif", color: "var(--accent2)" }}>
                        {results.length}
                      </div>
                      <div className="text-xs" style={{ color: "var(--muted)" }}>Domains</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Results */}
            <div className="lg:col-span-2">
              {/* Loading */}
              {isLoading && <LoadingAnimation />}

              {/* Error */}
              {error && (
                <div
                  className="rounded-2xl p-6 text-center"
                  style={{ background: "rgba(247,112,106,0.1)", border: "1px solid rgba(247,112,106,0.2)", color: "var(--accent2)" }}
                >
                  {error}
                </div>
              )}

              {/* Empty State */}
              {!isLoading && !hasGenerated && (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div
                    className="text-8xl mb-6 animate-spin-slow"
                    style={{ filter: "drop-shadow(0 0 30px rgba(124,106,247,0.3))" }}
                  >
                    ✦
                  </div>
                  <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>
                    Ready to forge names
                  </h3>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    Fill in your niche and hit generate
                  </p>
                </div>
              )}

              {/* Results */}
              {!isLoading && results.length > 0 && (
                <>
                  {/* Filter Tabs */}
                  <div className="flex gap-2 flex-wrap mb-6">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className="text-xs px-4 py-2 rounded-full capitalize font-semibold transition-all duration-200"
                        style={{
                          fontFamily: "Syne, sans-serif",
                          background: filter === cat ? "var(--accent)" : "var(--surface2)",
                          border: `1px solid ${filter === cat ? "var(--accent)" : "var(--border)"}`,
                          color: filter === cat ? "white" : "var(--muted)",
                        }}
                      >
                        {cat} {cat === "all" ? `(${results.length})` : `(${results.filter(r => r.category === cat).length})`}
                      </button>
                    ))}
                  </div>

                  {/* Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filtered.map((result, i) => (
                      <NameCard key={`${result.name}-${i}`} result={result} index={i} />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </main>
      </div>
    </>
  );
}