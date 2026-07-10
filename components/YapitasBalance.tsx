"use client";

export function YapitasBalanceExpanded({ total }: { total: number }) {
  return (
    <div className="flex flex-col items-center gap-1 py-6">
      <p className="text-3xl font-medium text-text-primary">{total} Yapitas</p>
      <p className="text-xs text-text-secondary">Acumuladas este semestre</p>
    </div>
  );
}

export function YapitasBalanceMini({ total }: { total: number }) {
  return (
    <div className="mx-auto w-fit px-3.5 py-1.5 rounded-pill bg-bg-subtle text-[13px] font-medium text-text-primary">
      Total: {total} Yapitas
    </div>
  );
}
