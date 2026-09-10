"use client";

import { useEffect, useRef, useState } from "react";

/** Embeds public/mgboard.html and sizes the iframe to the keyboard (no leftover canvas). */
export function MgboardPanel({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const fromBoard = useRef("");
  const [height, setHeight] = useState(280);

  useEffect(() => {
    function onMsg(ev: MessageEvent) {
      if (ev.origin !== window.location.origin) return;
      const data = ev.data as { type?: string; text?: string; height?: number };
      if (data?.type === "mgboard-text" && typeof data.text === "string") {
        fromBoard.current = data.text;
        onChange(data.text);
        return;
      }
      if (data?.type === "mgboard-height" && typeof data.height === "number") {
        const next = Math.round(data.height);
        if (next >= 160 && next <= 720) setHeight(next);
      }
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
      scrolling="no"
      style={{ height }}
      className="mt-3 block w-full overflow-hidden rounded-2xl border border-earth-500/20 bg-[#2c2c2e]"
    />
  );
}
