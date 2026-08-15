import { Award, Languages as LanguagesIcon } from "lucide-react";
import { achievements, languages, testScores } from "../data/content";
import Reveal from "./Reveal";

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <Reveal>
          <p className="font-mono text-sm text-teal-300/90 mb-3">05 · Beyond the résumé</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-50">
            Leadership & achievements
          </h2>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-teal-400/30 transition-colors">
                <Award size={18} className="text-teal-300 mb-3" />
                <h3 className="font-display text-base font-medium text-slate-100">{a.title}</h3>
                <p className="font-mono text-xs text-slate-500 mt-1">{a.period}</p>
                <p className="text-sm text-slate-400 mt-3 leading-relaxed">{a.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid md:grid-cols-2 gap-5">
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 h-full">
              <h3 className="font-display font-medium text-slate-100 mb-4">Test scores</h3>
              <div className="space-y-3">
                {testScores.map((t) => (
                  <div key={t.name} className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                    <span className="text-slate-200">{t.name}</span>
                    <span className="text-slate-500 text-xs font-mono">{t.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 h-full">
              <div className="flex items-center gap-2 mb-4">
                <LanguagesIcon size={16} className="text-teal-300" />
                <h3 className="font-display font-medium text-slate-100">Languages</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {languages.map((l) => (
                  <span
                    key={l.name}
                    className="text-sm px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 border border-white/10"
                  >
                    {l.name} <span className="text-slate-500">· {l.level}</span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
