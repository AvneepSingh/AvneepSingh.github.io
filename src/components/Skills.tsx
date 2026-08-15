import { motion } from "framer-motion";
import { skillGroups } from "../data/content";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36 bg-surface/40">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <Reveal>
          <p className="font-mono text-sm text-teal-300/90 mb-3">04 · Skills</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-50">
            What I work with
          </h2>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.08}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 h-full">
                <h3 className="font-display font-medium text-slate-100 mb-4">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.03 }}
                      className="text-sm px-3 py-1.5 rounded-lg bg-teal-400/[0.06] text-teal-200/90 border border-teal-400/15"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
