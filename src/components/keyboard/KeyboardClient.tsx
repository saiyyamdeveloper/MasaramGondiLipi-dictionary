"use client";

/** Full Mgboard_Web (public/mgboard.html) — same board as the search-bar icon. */
export function KeyboardClient() {
  return (
    <iframe
      title="Mgboard — Masaram Gondi keyboard"
      src="/mgboard.html"
      className="mt-4 h-[min(78dvh,820px)] w-full overflow-hidden rounded-2xl border border-earth-500/20 bg-[#1c1c1e]"
    />
  );
}
