"use client";

import { useState } from "react";

export function ToneForm() {
  const [tone, setTone] = useState("Professional and empathetic");
  const [maxWords, setMaxWords] = useState(120);

  return (
    <form className="space-y-4 rounded-xl border border-slate-200 p-4">
      <div>
        <label className="mb-1 block text-sm font-medium">Default Tone</label>
        <input
          value={tone}
          onChange={(event) => setTone(event.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Max Reply Words</label>
        <input
          type="number"
          min={40}
          max={240}
          value={maxWords}
          onChange={(event) => setMaxWords(Number(event.target.value))}
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
      </div>
      <button
        type="button"
        className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-medium text-white hover:bg-brand-900"
      >
        Save Defaults
      </button>
    </form>
  );
}

