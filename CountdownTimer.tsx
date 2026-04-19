import { useEffect, useState } from "react";

function getTarget() {
  // 24 hours from first visit, persisted in localStorage
  if (typeof window === "undefined") return Date.now() + 24 * 60 * 60 * 1000;
  const stored = localStorage.getItem("sale-ends-at");
  if (stored) {
    const t = parseInt(stored, 10);
    if (t > Date.now()) return t;
  }
  const next = Date.now() + 24 * 60 * 60 * 1000;
  localStorage.setItem("sale-ends-at", String(next));
  return next;
}

export function CountdownTimer() {
  const [target, setTarget] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    setTarget(getTarget());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!target) {
    return (
      <div className="flex gap-2 font-mono text-sm">
        <span className="rounded-md bg-card px-3 py-1.5">--:--:--</span>
      </div>
    );
  }

  const diff = Math.max(0, target - now);
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  const s = Math.floor((diff % 60_000) / 1000);

  const Box = ({ v, label }: { v: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="rounded-lg bg-card border border-border px-3 py-2 font-mono text-xl font-bold text-primary tabular-nums min-w-[3rem] text-center">
        {String(v).padStart(2, "0")}
      </div>
      <span className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex items-center gap-2">
      <Box v={h} label="Hours" />
      <span className="text-primary font-bold">:</span>
      <Box v={m} label="Min" />
      <span className="text-primary font-bold">:</span>
      <Box v={s} label="Sec" />
    </div>
  );
}
