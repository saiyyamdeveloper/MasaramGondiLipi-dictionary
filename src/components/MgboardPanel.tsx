"use client";

import { useEffect, useRef } from "react";

/** Embeds public/mgboard.html (Saiyyam Ji's Mgboard_Web) into the search page. */
export function MgboardPanel({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const fromBoard = useRef("");

  useEffect(() => {
    function onMsg(ev: MessageEvent) {
      if (ev.origin !== window.location.origin) return;
      const data = ev.data as { type?: string; text?: string };
      if (data?.type !== "mgboard-text" || typeof data.text !== "string") return;
      fromBoard.current = data.text;
      onChange(data.text);
    }
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [onChange]);

  useEffect(() => {
    if (value === fromBoard.current) return;
    ref.current?.contentWindow?.postMessage(
      { type: "mgboard-set", text: value },
      window.location.origin
    );
  }, [value]);

  return (
    <iframe
      ref={ref}
      title="Mgboard — Masaram Gondi keyboard"
      src="/mgboard.html?embed=1"
      className="mt-3 h-[22rem] w-full rounded-2xl border border-earth-500/20 bg-[#2c2c2e] sm:h-[26rem]"
    />
  );
}
