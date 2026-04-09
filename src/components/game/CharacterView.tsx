"use client";

interface CharacterViewProps {
  characterId?: string;
}

export function CharacterView({ characterId }: CharacterViewProps) {
  if (!characterId) return <div className="h-56" />;

  // Very simple pixel art placeholders (ASCII/Pixel style)
  let ascii = "";
  if (characterId === "grandpa_hacker") {
    ascii = `
       .-------.
      /  -   -  \\
     |     ^     |
     |    ---    |
      '---------'
    `;
  } else if (characterId === "tired_daughter") {
    ascii = `
       .-------.
      /  .   .  \\
     |     -     |
     |    ---    |
      '---------'
    `;
  } else if (characterId === "old_mother" || characterId === "elderly_woman") {
    ascii = `
       .-------.
      /  u   u  \\
     |     ㅅ     |
     |    ---    |
      '---------'
    `;
  } else if (characterId === "angry_clerk") {
    ascii = `
       _________
      /  >   <  \\
     |     .     |
     |    ---    |
      '---------'
    `;
  } else if (characterId === "bored_clerk") {
    ascii = `
       _________
      /  _   _  \\
     |     .     |
     |    ---    |
      '---------'
    `;
  } else if (characterId === "system") {
    ascii = `
      - 記録 -
    `;
  } else {
    ascii = `
       _________
      /  ?   ?  \\
     |     ~     |
     |    ---    |
      '---------'
    `;
  }

  return (
    <div className="flex justify-center items-center h-64 w-full my-4">
      <div className="text-white whitespace-pre font-mono text-xl sm:text-2xl leading-none font-bold text-center">
        {ascii}
      </div>
    </div>
  );
}
