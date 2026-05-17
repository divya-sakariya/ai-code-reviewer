"use client";
import { useState } from "react";

const LANGUAGES = ["JavaScript", "TypeScript", "Python", "Rust", "Go", "Java", "C++", "C#"];

export default function Home() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("JavaScript");
  const [review, setReview] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState(false);

  async function handleReview() {
    if (!code.trim()) return;
    setLoading(true);
    setReview("");
    setError("");
    const res = await fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, language }),
    });
    const data = await res.json();
    if (data.error) {
      setError(data.error);
    } else {
      setReview(data.review);
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#0f0f13] text-[#e8e8f0] px-4 py-12">
      {/* Header */}
      <div className="max-w-3xl mx-auto mb-10 animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center shadow-lg shadow-violet-900/50">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          <span className="text-xs font-semibold tracking-widest text-violet-400 uppercase">AI-Powered</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-white">Code Reviewer</h1>
        <p className="mt-2 text-sm text-[#888899]">Paste your code, pick a language, get instant AI feedback.</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-5">
        {/* Language selector */}
        <div className="animate-fade-in delay-100">
          <label className="block text-xs font-semibold tracking-wide text-[#888899] uppercase mb-2">
            Language
          </label>
          <div className="flex flex-wrap gap-2">
            {LANGUAGES.map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-all duration-150 cursor-pointer ${
                  language === lang
                    ? "bg-violet-600 border-violet-500 text-white shadow-md shadow-violet-900/40"
                    : "bg-[#1a1a24] border-[#2e2e42] text-[#888899] hover:border-violet-500 hover:text-violet-300"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Code input */}
        <div className="animate-fade-in delay-200">
          <label className="block text-xs font-semibold tracking-wide text-[#888899] uppercase mb-2">
            Code
          </label>
          <div className="relative rounded-xl border border-[#2e2e42] bg-[#13131c] overflow-hidden focus-within:border-violet-500 transition-colors duration-200 focus-within:shadow-lg focus-within:shadow-violet-900/20">
            {/* Dot decoration */}
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-[#2e2e42]">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              <span className="ml-2 text-xs text-[#555566] font-mono">{language.toLowerCase()}</span>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`// Paste your ${language} code here...`}
              rows={14}
              className="w-full bg-transparent px-5 py-4 text-sm font-mono text-[#c8c8d8] placeholder-[#3a3a55] resize-y focus:outline-none leading-relaxed"
            />
          </div>
        </div>

        {/* Submit button */}
        <div className="animate-fade-in delay-300">
          <button
            onClick={handleReview}
            disabled={loading || !code.trim()}
            className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer ${
              loading || !code.trim()
                ? "bg-[#1a1a24] text-[#444455] border border-[#2e2e42] cursor-not-allowed"
                : "bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-900/40 hover:shadow-violet-800/60 animate-pulse-glow"
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4 animate-spin-slow" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
                Analysing…
              </span>
            ) : (
              "Review Code →"
            )}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="animate-slide-up p-4 rounded-xl bg-red-950/50 border border-red-800/60 text-red-400 text-sm">
            <span className="font-semibold">Error: </span>{error}
          </div>
        )}

        {/* Review result */}
        {review && (
          <div className="animate-slide-up rounded-xl border border-[#2e2e42] bg-[#13131c] overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-3 border-b border-[#2e2e42] bg-[#1a1a26]">
              <div className="w-2 h-2 rounded-full bg-green-400 shadow-sm shadow-green-400/50" />
              <span className="text-xs font-semibold tracking-wide text-[#888899] uppercase">Review</span>
            </div>
            <div className="px-5 py-5 text-sm text-[#c8c8d8] whitespace-pre-wrap leading-7 font-mono">
              {review}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
