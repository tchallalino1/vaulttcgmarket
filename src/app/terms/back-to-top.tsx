"use client";

export function BackToTop() {
  return (
    <button
      className="text-sm font-semibold text-[#dc2626] hover:underline"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      Back to Top
    </button>
  );
}