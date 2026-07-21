import { Flame, Check } from "lucide-react";

const DAYS = [
  { label: "Mon", done: true },
  { label: "Tue", done: true },
  { label: "Wed", done: true },
  { label: "Thu", done: true },
  { label: "Fri", done: true },
  { label: "Sat", done: false },
  { label: "Sun", done: false },
];

export function StreakCard() {
  return (
    <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <h3 className="text-[15px] font-extrabold text-kwan-navy">
        Daily Learning Streak
      </h3>

      <div className="mt-4 flex items-center gap-2">
        <Flame className="h-8 w-8 fill-orange-400 text-orange-500" />
        <p>
          <span className="text-3xl font-extrabold text-orange-500">12</span>{" "}
          <span className="text-sm font-semibold text-slate-500">Days</span>
        </p>
      </div>

      <p className="mt-3 text-[13px] leading-relaxed text-slate-500">
        Keep learning every day to keep your streak alive!
      </p>

      <div className="mt-5 grid grid-cols-7 gap-2">
        {DAYS.map((d) => (
          <div key={d.label} className="flex flex-col items-center gap-1.5">
            <span
              className={
                d.done
                  ? "flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white"
                  : "h-6 w-6 rounded-full bg-slate-100"
              }
            >
              {d.done && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
            </span>
            <span className="text-[10.5px] font-medium text-slate-400">
              {d.label}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}
