import Link from "next/link";
import { BookOpen, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const COLUMNS = [
  {
    title: "Learn",
    links: ["Primary (P1–P7)", "Secondary (S1–S6)", "Revision Centre", "Past Papers"],
  },
  {
    title: "Platform",
    links: ["KWAN Academy", "AI Tutor", "Video Lessons", "Discussion Forum"],
  },
  {
    title: "Company",
    links: ["About KWAN", "Careers", "Partner Schools", "Contact Us"],
  },
  {
    title: "Support",
    links: ["Help Centre", "Terms of Service", "Privacy Policy", "Report an Issue"],
  },
];

export function Footer() {
  return (
    <footer className="bg-kwan-navy">
      <div className="mx-auto max-w-[1440px] px-6 py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-kwan-yellow">
                <BookOpen className="h-5 w-5" strokeWidth={2.25} />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-white">
                KWAN
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Quality education for every Ugandan — anytime, anywhere. Built and
              hosted with pride in Uganda.
            </p>
            <div className="mt-5 flex gap-3">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="focus-ring flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-kwan-yellow"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-bold text-white">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="focus-ring text-sm text-slate-400 transition-colors hover:text-kwan-yellow"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} KWAN. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Available in English · Luganda · Swahili · French
          </p>
        </div>
      </div>
    </footer>
  );
}
