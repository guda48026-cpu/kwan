import Link from "next/link";
import { GraduationCap, Search, Sparkles, PlayCircle } from "lucide-react";

const AVATAR_COLORS = ["bg-rose-400", "bg-amber-400", "bg-emerald-400", "bg-sky-400"];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-kwan-navy">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-kwan-yellow/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-0 h-[380px] w-[380px] rounded-full bg-kwan-blue/20 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 px-6 py-16 lg:grid-cols-2 lg:gap-10 lg:px-10 lg:py-24">
        {/* Copy */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white ring-1 ring-white/15">
            WELCOME TO KWAN <span aria-hidden>👋</span>
          </span>

          <h1 className="mt-6 text-[42px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[56px]">
            Learn Smarter,
            <br />
            Achieve <span className="text-kwan-yellow">Greater</span>
          </h1>

          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-slate-300">
            Quality education for every Ugandan. Access lessons, notes, videos,
            past papers, quizzes and more. Anytime. Anywhere.
          </p>

          <form className="mt-8 flex max-w-xl items-center gap-2 rounded-2xl bg-white p-2 shadow-soft">
            <Search className="ml-2 h-5 w-5 shrink-0 text-slate-400" />
            <input
              type="text"
              placeholder="Search for subjects, topics, lessons, notes, past papers..."
              className="focus-ring w-full bg-transparent px-1 py-2.5 text-[15px] text-slate-700 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="focus-ring shrink-0 rounded-xl bg-kwan-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Search
            </button>
          </form>

          <div className="mt-8 flex items-center gap-3">
            <div className="flex -space-x-3">
              {AVATAR_COLORS.map((color, i) => (
                <span
                  key={i}
                  className={`h-9 w-9 rounded-full ${color} ring-2 ring-kwan-navy`}
                />
              ))}
            </div>
            <p className="text-sm text-slate-300">
              <span className="font-bold text-white">125,000+</span> learners are
              already learning on KWAN
            </p>
          </div>
        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-[520px] lg:mx-0 lg:ml-auto">
          <div className="rounded-[28px] bg-white/[0.06] p-4 ring-1 ring-white/10 backdrop-blur-sm">
            <div className="rounded-3xl bg-white p-5 shadow-soft">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-kwan-blue">
                  AI Tutor
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="rounded-2xl rounded-tl-sm bg-slate-100 px-4 py-2.5 text-sm text-slate-600">
                  How do I balance a chemical equation?
                </div>
                <div className="ml-auto flex max-w-[85%] items-start gap-2 rounded-2xl rounded-tr-sm bg-kwan-navy px-4 py-2.5 text-sm text-white">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-kwan-yellow" />
                  Start by counting atoms on each side, then adjust
                  coefficients&nbsp;…
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  { label: "Physics", pct: 72 },
                  { label: "Biology", pct: 88 },
                  { label: "Math", pct: 64 },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-center"
                  >
                    <p className="text-lg font-bold text-kwan-navy">{s.pct}%</p>
                    <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute -bottom-8 -left-4 flex w-[280px] items-center gap-3 rounded-2xl bg-white p-4 shadow-soft sm:-left-10">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-kwan-navy text-kwan-yellow">
              <GraduationCap className="h-6 w-6" />
            </span>
            <div>
              <p className="text-[13px] font-bold text-kwan-navy">KWAN Academy</p>
              <p className="text-[11.5px] leading-snug text-slate-500">
                Professional courses to build your skills and advance your career.
              </p>
              <Link
                href="/academy"
                className="focus-ring mt-1 inline-flex items-center gap-1 text-[12px] font-semibold text-kwan-blue"
              >
                Explore Courses <span aria-hidden>→</span>
              </Link>
            </div>
          </div>

          <div className="absolute -top-5 -right-2 hidden items-center gap-2 rounded-2xl bg-white px-4 py-2.5 shadow-soft sm:flex">
            <PlayCircle className="h-4 w-4 text-kwan-blue" />
            <span className="text-xs font-semibold text-slate-600">
              6,500+ video lessons
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
