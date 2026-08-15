import { Briefcase, MapPin } from "lucide-react";
import { experience } from "../data/content";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-36 bg-surface/40">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <Reveal>
          <p className="font-mono text-sm text-teal-300/90 mb-3">02 · Experience</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-50">
            Where I've worked
          </h2>
        </Reveal>

        <div className="mt-14 relative">
          <div className="absolute left-[15px] sm:left-[19px] top-2 bottom-2 w-px bg-white/10" aria-hidden="true" />

          <div className="space-y-10">
            {experience.map((job, i) => (
              <Reveal key={job.role + job.org} delay={i * 0.05}>
                <div className="relative pl-12 sm:pl-14">
                  <div className="absolute left-0 top-1 h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-surface border border-teal-400/40 grid place-items-center">
                    <Briefcase size={16} className="text-teal-300" />
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 hover:border-teal-400/30 transition-colors">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-medium text-slate-100">{job.role}</h3>
                      <span className="font-mono text-xs text-slate-500">{job.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1 text-sm text-teal-300/90">
                      <span>{job.org}</span>
                      {job.location && (
                        <span className="flex items-center gap-1 text-slate-500 text-xs ml-2">
                          <MapPin size={12} /> {job.location}
                        </span>
                      )}
                    </div>
                    <ul className="mt-3 space-y-1.5">
                      {job.points.map((p, idx) => (
                        <li key={idx} className="text-sm text-slate-400 leading-relaxed flex gap-2">
                          <span className="text-teal-400 mt-1.5">▸</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
