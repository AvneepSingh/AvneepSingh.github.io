import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Download, Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile } from "../data/content";
import Reveal from "./Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable — no-op
    }
  };

  return (
    <section id="contact" className="relative py-28 md:py-36 bg-surface/40">
      <div className="mx-auto max-w-4xl px-6 md:px-8 text-center">
        <Reveal>
          <p className="font-mono text-sm text-teal-300/90 mb-3">06 · Contact</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-50">
            Let's build something
          </h2>
          <p className="mt-4 text-slate-400 max-w-lg mx-auto leading-relaxed">
            Open to internships, research collaborations, and full-time roles across software, AI/ML,
            and data. If any of that sounds like your team, I'd love to hear from you.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={copyEmail}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-teal-400 text-ink font-medium text-sm hover:bg-teal-300 transition-colors"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied!" : profile.email}
            </button>
            <a
              href={profile.resumeUrl}
              download
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 text-slate-200 font-medium text-sm hover:border-teal-300/50 hover:text-teal-200 transition-colors"
            >
              <Download size={16} />
              Download CV
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-10 flex items-center justify-center gap-3">
            {[
              { icon: FaGithub, href: profile.github, label: "GitHub" },
              { icon: FaLinkedin, href: profile.linkedin, label: "LinkedIn" },
              { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
              { icon: Phone, href: `tel:${profile.phone.replace(/[^\d+]/g, "")}`, label: "Phone" },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={label}
                whileHover={{ y: -3 }}
                className="h-12 w-12 grid place-items-center rounded-full border border-white/10 text-slate-300 hover:text-teal-300 hover:border-teal-300/40 transition-colors"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
