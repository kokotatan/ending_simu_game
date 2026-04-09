"use client";

import { Choice } from "@/data/types";

interface ChoiceMenuProps {
  choices: Choice[];
  onSelect: (nextNodeId: string) => void;
}

export function ChoiceMenu({ choices, onSelect }: ChoiceMenuProps) {
  if (choices.length === 0) return null;

  return (
    <div className="flex flex-col gap-3 mt-4">
      {choices.map((idx, index) => (
        <button
          key={`${idx.nextNodeId}-${index}`}
          className="border-2 border-white/60 p-6 text-center text-xl sm:text-2xl hover:border-orange-500 hover:text-orange-500 transition-all active:scale-95 bg-black"
          onClick={() => onSelect(idx.nextNodeId)}
        >
          {idx.text}
        </button>
      ))}
    </div>
  );
}
