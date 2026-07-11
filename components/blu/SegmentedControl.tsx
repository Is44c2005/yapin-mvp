"use client";

export function SegmentedControl({
  options,
  active,
  onChange,
}: {
  options: string[];
  active: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex bg-blu-bg rounded-full p-1 gap-1">
      {options.map((opt) => {
        const isActive = opt === active;
        return (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={`flex-1 h-10 rounded-full text-sm font-medium transition ${
              isActive ? "bg-blu-segment text-white" : "text-blu-navy"
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
