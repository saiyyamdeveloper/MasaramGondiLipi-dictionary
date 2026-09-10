"use client";

import Link from "next/link";
import { MgboardPanel } from "@/components/MgboardPanel";

/** Mgboard types into the converter input. */
export function ConverterKeyboard({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <div>
      <MgboardPanel value={value} onChange={onChange} />
      <p className="mt-2 text-right">
        <Link
          href="/keyboard"
          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2 text-sm font-medium text-terracotta-600 underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-500"
        >
          Open Full Keyboard →
        </Link>
      </p>
    </div>
  );
}
