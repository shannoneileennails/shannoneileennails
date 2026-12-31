'use client';

import { useState } from 'react';

const fingers = ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky'];
const hands = ['Left', 'Right'];

export default function SizeForm() {
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [status, setStatus] = useState('');

  const keys = hands.flatMap((h) => fingers.map((f) => `${h} ${f}`));
  const complete = keys.every((k) => Number(sizes[k]) > 0);
  const summary = hands
    .map((h) => `${h} hand: ${fingers.map((f) => `${f} ${sizes[`${h} ${f}`] || '?'}mm`).join(', ')}`)
    .join('\n');

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setStatus('Copied. Paste it into your order note or message.');
    } catch {
      setStatus('Could not copy. Select the text above and copy it yourself.');
    }
  }

  return (
    <div className="space-y-8">
      {hands.map((hand) => (
        <fieldset key={hand}>
          <legend className="font-display text-3xl mb-3">{hand} hand (mm)</legend>
          <div className="grid grid-cols-5 gap-2 sm:gap-4">
            {fingers.map((finger) => (
              <label key={finger} className="flex flex-col items-center gap-2 text-xs sm:text-sm">
                <input
                  type="number"
                  inputMode="decimal"
                  min="1"
                  step="0.5"
                  value={sizes[`${hand} ${finger}`] ?? ''}
                  onChange={(e) => {
                    setSizes({ ...sizes, [`${hand} ${finger}`]: e.target.value });
                    setStatus('');
                  }}
                  className="nail w-full aspect-[3/5] bg-butter text-deep text-center text-lg font-semibold"
                />
                {finger}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <pre className="whitespace-pre-wrap rounded-lg bg-trench p-4 text-sm select-all">{summary}</pre>
      <button
        onClick={copy}
        disabled={!complete}
        className="rounded-full bg-butter text-deep font-semibold px-8 py-3 cursor-pointer disabled:opacity-50 disabled:cursor-default"
      >
        {complete ? 'Copy my sizes' : 'Fill in all ten to copy'}
      </button>
      <p role="status">{status}</p>
    </div>
  );
}
