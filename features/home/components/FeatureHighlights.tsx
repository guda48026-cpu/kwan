import {
  BookOpen,
  FileText,
  PlayCircle,
  Bot,
  ClipboardCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  chip: string;
  fg: string;
};

const FEATURES: Feature[] = [
  { icon: BookOpen, title: "Revision Centre", subtitle: "Practice & Improve", chip: "bg-chip-blue", fg: "text-chip-blue-fg" },
  { icon: FileText, title: "Past Papers", subtitle: "UNEB & School", chip: "bg-chip-green", fg: "text-chip-green-fg" },
  { icon: PlayCircle, title: "Video Lessons", subtitle: "Watch & Learn", chip: "bg-chip-purple", fg: "text-chip-purple-fg" },
  { icon: Bot, title: "AI Tutor", subtitle: "Ask & Learn", chip: "bg-chip-orange", fg: "text-chip-orange-fg" },
  { icon: ClipboardCheck, title: "Quizzes", subtitle: "Test Yourself", chip: "bg-chip-red", fg: "text-chip-red-fg" },
  { icon: Users, title: "Discussion Forum", subtitle: "Connect & Learn", chip: "bg-chip-blue", fg: "text-chip-blue-fg" },
];

export function FeatureHighlights() {
  return (
    <section className="border-b border-slate-100 bg-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-6 gap-y-8 px-6 py-10 sm:grid-cols-3 lg:grid-cols-6 lg:px-10">
        {FEATURES.map((f) => (
          <a
            key={f.title}
            href="#"
            className="focus-ring group flex items-center gap-3 rounded-xl p-1 transition-colors hover:bg-slate-50"
          >
            <span
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${f.chip} ${f.fg} transition-transform group-hover:scale-105`}
            >
              <f.icon className="h-5 w-5" strokeWidth={2} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[14px] font-semibold text-kwan-navy">
                {f.title}
              </span>
              <span className="block truncate text-[12.5px] text-slate-400">
                {f.subtitle}
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
