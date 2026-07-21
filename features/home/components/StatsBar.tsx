import { Users, BookOpen, GraduationCap, HelpCircle, School, PlayCircle } from "lucide-react";

const STATS = [
  { icon: Users, value: "125,000+", label: "Active Learners", color: "text-sky-400" },
  { icon: BookOpen, value: "6,500+", label: "Lessons", color: "text-emerald-400" },
  { icon: GraduationCap, value: "70+", label: "Subjects", color: "text-blue-300" },
  { icon: HelpCircle, value: "25,000+", label: "Revision Questions", color: "text-fuchsia-400" },
  { icon: School, value: "800+", label: "Schools", color: "text-amber-400" },
  { icon: PlayCircle, value: "15,000+", label: "Videos", color: "text-rose-400" },
];

export function StatsBar() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 lg:px-10">
      <div className="-translate-y-10 rounded-2xl bg-kwan-ink px-6 py-8 shadow-soft sm:px-10">
        <div className="grid grid-cols-2 gap-y-7 sm:grid-cols-3 lg:grid-cols-6">
          {STATS.map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <s.icon className={`h-6 w-6 shrink-0 ${s.color}`} strokeWidth={2} />
              <div>
                <p className="text-lg font-extrabold leading-none text-white sm:text-xl">
                  {s.value}
                </p>
                <p className="mt-1 text-[12.5px] text-slate-400">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
