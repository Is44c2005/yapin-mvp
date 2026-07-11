"use client";

export function InfoCard({
  dotColor,
  label,
  monto,
  sub,
}: {
  dotColor: "lavender" | "navy";
  label: string;
  monto: string;
  sub: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col gap-1.5 flex-1">
      <div className="flex items-center gap-2">
        <span
          className={`w-2 h-2 rounded-full shrink-0 ${
            dotColor === "lavender" ? "bg-blu-dot-lavender" : "bg-blu-navy"
          }`}
        />
        <span className="text-[13px] text-blu-gray">{label}</span>
      </div>
      <span className="text-2xl font-bold text-blu-navy">{monto}</span>
      <span className="text-[12px] text-blu-gray">{sub}</span>
    </div>
  );
}
