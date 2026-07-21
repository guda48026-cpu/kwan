import Link from "next/link";
import { Compass, BookText, Dna, Atom, FlaskConical, Landmark, type LucideIcon } from "lucide-react";

type Subject = {
  icon: LucideIcon;
  name: string;
  levels: string;
  chip: string;
  fg: string;
};

const SUBJECTS: Subject[] = [
  { icon: Compass, name: "Mathematics", levels: "All Classes", chip: "bg-chip-blue", fg: "text-chip-blue-fg" },
  { icon: BookText, name: "English", levels: "All Classes", chip: "bg-chip-green", fg: "text-chip-green-fg" },
  { icon: Dna, name: "Biology", levels: "S1 - S6", chip: "bg-chip-green", fg: "text-chip-green-fg" },
  { icon: Atom, name: "Physics", levels: "S1 - S6", chip: "bg-chip-purple", fg: "text-chip-purple-fg" },
  { icon: FlaskConical, name: "Chemistry", levels: "S1 - S6", chip: "bg-chip-orange", fg: "text-chip-orange-fg" },
  { icon: Landmark, name: "History", levels: "S1 - S6", chip: "bg-amber-100", fg: "text-amber-700" },
];

export function PopularSubjects() {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <h2 className="text-2xl font-extrabold tracking-tight text-kwan-navy">
          Explore Popular Subjects
        </h2>
        <Link
          href="/subjects"
          className="focus-ring hidden items-center gap-1 text-sm font-semibold text-kwan-blue sm:inline-flex"
        >
          View all subjects <span aria-hidden>→</span>
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {SUBJECTS.map((s) => (
          <a
            key={s.name}
            href="#"
            className="focus-ring group rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-soft"
          >
            <span
              className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${s.chip} ${s.fg}`}
            >
              <s.icon className="h-7 w-7" strokeWidth={1.75} />
            </span>
            <p className="mt-3 text-[15px] font-bold text-kwan-navy">{s.name}</p>
            <p className="mt-0.5 text-[12.5px] text-slate-400">{s.levels}</p>
          </a>
        ))}
      </div>

      <Link
        href="/subjects"
        className="focus-ring mt-5 flex items-center justify-center gap-1 text-sm font-semibold text-kwan-blue sm:hidden"
      >
        View all subjects <span aria-hidden>→</span>
      </Link>
    </div>
  );
}
