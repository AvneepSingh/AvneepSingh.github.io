import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile } from "../data/content";
import TypewriterRoles from "./TypewriterRoles";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden bg-grid">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-teal-500/20 blur-[120px]" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-violet-500/20 blur-[120px]" />
        <div className="absolute inset-0 bg-noise" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 md:px-8 pt-24 pb-20 w-full">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-sm text-teal-300/90 mb-5"
        >
          Hey, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display font-semibold text-5xl sm:text-6xl md:text-7xl tracking-tight text-slate-50"
        >
          {profile.name}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 font-display text-2xl sm:text-3xl md:text-4xl font-medium text-slate-200 h-10 sm:h-12"
        >
          <TypewriterRoles roles={profile.roles} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 max-w-xl text-slate-400 text-base sm:text-lg leading-relaxed"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="px-6 py-3 rounded-full bg-teal-400 text-ink font-medium text-sm hover:bg-teal-300 transition-colors"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full border border-white/15 text-slate-200 font-medium text-sm hover:border-teal-300/50 hover:text-teal-200 transition-colors"
          >
            Get in touch
          </a>

          <div className="flex items-center gap-2 ml-1">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="h-11 w-11 grid place-items-center rounded-full border border-white/10 text-slate-300 hover:text-teal-300 hover:border-teal-300/40 transition-colors"
            >
              <FaGithub size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="h-11 w-11 grid place-items-center rounded-full border border-white/10 text-slate-300 hover:text-teal-300 hover:border-teal-300/40 transition-colors"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="h-11 w-11 grid place-items-center rounded-full border border-white/10 text-slate-300 hover:text-teal-300 hover:border-teal-300/40 transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
}
