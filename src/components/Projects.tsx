import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { projects } from "../data/content";
import Reveal from "./Reveal";

const FILTERS = ["All", "AI/ML", "Software", "Data", "Systems", "Business"] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter))),
    [filter]
  );

  const featured = filtered.filter((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <Reveal>
          <p className="font-mono text-sm text-teal-300/90 mb-3">03 · Projects</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-50">
            Things I've built
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
                  filter === f
                    ? "bg-teal-400 text-ink border-teal-400 font-medium"
                    : "border-white/10 text-slate-400 hover:border-teal-300/40 hover:text-slate-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        {featured.length > 0 && (
          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {featured.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="h-full rounded-2xl border border-teal-400/20 bg-gradient-to-br from-teal-400/[0.06] to-violet-400/[0.04] p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-medium text-slate-100">{p.title}</h3>
                    {p.status && (
                      <span className="shrink-0 flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">
                        <Sparkles size={11} /> {p.status}
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-xs text-slate-500 mt-1">{p.period}</p>
                  <p className="mt-3 text-sm text-slate-400 leading-relaxed">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-slate-400 border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        )}

        {rest.length > 0 && (
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {rest.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.04}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-teal-400/30 transition-colors"
                >
                  <h3 className="font-display text-base font-medium text-slate-100">{p.title}</h3>
                  <p className="font-mono text-xs text-slate-500 mt-1">{p.period}</p>
                  <p className="mt-3 text-sm text-slate-400 leading-relaxed">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-slate-400 border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
