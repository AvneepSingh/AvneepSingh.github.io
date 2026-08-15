import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="mx-auto max-w-6xl px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind & Framer Motion.
        </p>
        <a href="#top" className="text-xs text-slate-500 hover:text-teal-300 transition-colors">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
