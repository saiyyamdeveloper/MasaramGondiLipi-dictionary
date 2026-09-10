import type { Metadata } from "next";
import { KeyboardClient } from "@/components/keyboard/KeyboardClient";

export const metadata: Metadata = {
  title: "Mgboard · Masaram Gondi Keyboard · कीबोर्ड",
  description:
    "Type Masaram Gondi with Mgboard — on-screen keyboard for Gondi Unicode (U+11D00–U+11D5F).",
  alternates: { canonical: "/keyboard" },
};

export default function KeyboardPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="font-display text-3xl font-bold text-forest-600">Mgboard</h1>
      <p className="mt-2 text-sm text-ink-700/70">
        मसराम गोंडी कीबोर्ड — टाइप करें, कॉपी करें।
      </p>
      <KeyboardClient />
    </div>
  );
}
