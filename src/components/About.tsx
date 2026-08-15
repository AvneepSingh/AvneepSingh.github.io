import { GraduationCap } from "lucide-react";
import { education, profile, stats } from "../data/content";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <Reveal>
          <p className="font-mono text-sm text-teal-300/90 mb-3">01 · About</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-50">
            A little about me
          </h2>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-5 gap-12">
          <div className="md:col-span-3 space-y-5">
            {profile.bio.map((para, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-slate-400 leading-relaxed">{para}</p>
              </Reveal>
            ))}

            <Reveal delay={0.3}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="font-display text-2xl font-semibold text-teal-300">{s.value}</div>
                    <div className="text-xs text-slate-500 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal direction="left" delay={0.15} className="md:col-span-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <div className="flex items-center gap-2 text-slate-300 mb-5">
                <GraduationCap size={18} className="text-teal-300" />
                <h3 className="font-display font-medium">Education</h3>
              </div>
              <div className="space-y-6">
                {education.map((ed) => (
                  <div key={ed.school} className="relative pl-4 border-l border-white/10">
                    <p className="text-sm text-slate-200 font-medium">{ed.degree}</p>
                    <p className="text-sm text-slate-400 mt-0.5">{ed.school}</p>
                    <p className="text-xs text-slate-500 mt-1 font-mono">{ed.period}</p>
                    <p className="text-xs text-teal-300/80 mt-1">{ed.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
