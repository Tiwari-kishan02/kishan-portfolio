"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { PROFILE } from "@/data/profile";
import { Mail, MapPin, CheckCircle2, Globe, Send, Terminal as TerminalIcon, ExternalLink, Code } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/Icons";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "", hp: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "fallback" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [fallbackUrl, setFallbackUrl] = useState("");

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email is required";
    if (form.message.trim().length < 10) e.message = "Message must be at least 10 characters";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setStatus("success");
        setStatusMessage(data.message || "Thank you for reaching out! Your message was delivered successfully.");
        setForm({ name: "", email: "", message: "", hp: "" });
      } else if (data.fallback === "mailto" && data.mailtoUrl) {
        setStatus("fallback");
        setStatusMessage(data.message || "Please click below to send via your email client.");
        setFallbackUrl(data.mailtoUrl);
      } else {
        setStatus("error");
        setStatusMessage(data.error || "Failed to deliver message. Please reach out via email directly.");
      }
    } catch {
      // In offline/static mode, gracefully provide mailto fallback
      const mailtoSubject = encodeURIComponent(`Portfolio Message from ${form.name}`);
      const mailtoBody = encodeURIComponent(`Hi Kishan,\n\n${form.message}\n\nFrom: ${form.name} (${form.email})`);
      setFallbackUrl(`mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`);
      setStatus("fallback");
      setStatusMessage("Could not connect to automated service. Click below to launch your email client.");
    }
  };

  const field = (name: keyof typeof form) => ({
    value: form[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [name]: e.target.value }),
  });

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact Kishan"
          subtitle="Open to software engineering internships, entry-level developer roles, or technical collaborations."
          className="mb-14"
        />

        <div className="grid md:grid-cols-12 gap-10">
          {/* Info Column (md:col-span-5) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 flex flex-col justify-between gap-6"
          >
            <div className="glass glow-border-crimson rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-100 mb-1">Direct Channels</h3>
                <p className="text-xs text-slate-400 font-light">
                  Feel free to reach out directly via email or professional profiles.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    icon: <Mail size={18} />,
                    label: "Email",
                    value: PROFILE.email,
                    href: `mailto:${PROFILE.email}`,
                  },
                  {
                    icon: <Globe size={18} />,
                    label: "Domain",
                    value: PROFILE.domain,
                    href: `https://${PROFILE.domain}`,
                  },
                  {
                    icon: <Github size={18} />,
                    label: "GitHub",
                    value: "Tiwari-kishan02",
                    href: PROFILE.github,
                  },
                  {
                    icon: <Linkedin size={18} />,
                    label: "LinkedIn",
                    value: "kishan-tiwari",
                    href: PROFILE.linkedin,
                  },
                  {
                    icon: <Code size={18} />,
                    label: "LeetCode",
                    value: "KishanOps",
                    href: PROFILE.leetcode,
                  },
                  {
                    icon: <MapPin size={18} />,
                    label: "Location",
                    value: PROFILE.location,
                    href: undefined,
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 group">
                    <div className="p-2.5 rounded-xl bg-crimson-950/70 border border-crimson-800/40 text-crimson-400 group-hover:border-crimson-600 transition-colors">
                      {item.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          aria-label={`Kishan Tiwari on ${item.label}`}
                          className="text-sm font-medium text-slate-200 hover:text-crimson-400 transition-colors truncate block"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-slate-200">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Terminal Hint: hides 'Press ~' on mobile, shows visible touch prompt */}
              <div className="p-3.5 rounded-xl bg-surface-900 border border-white/5 flex items-center gap-2.5 text-xs text-slate-400 font-mono">
                <TerminalIcon size={16} className="text-crimson-400 shrink-0" />
                <span className="hidden sm:inline">
                  Tip: Press <kbd className="px-1.5 py-0.5 rounded bg-surface-800 border border-white/10 text-crimson-300">~</kbd> or click the terminal icon to open the interactive CLI.
                </span>
                <span className="sm:hidden">
                  Tip: Tap the terminal button in the bottom-right corner to open the CLI.
                </span>
              </div>
            </div>
          </motion.div>

          {/* Form Column (md:col-span-7) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <div className="glass glow-border-crimson rounded-2xl p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-crimson-950/80 border border-crimson-600 flex items-center justify-center mx-auto text-crimson-400 shadow-glow-crimson">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-100">Message Delivered</h3>
                    <p className="text-sm text-slate-400 max-w-sm mx-auto">
                      {statusMessage}
                    </p>
                    <div className="pt-4">
                      <Button variant="outline" onClick={() => setStatus("idle")}>
                        Send another message
                      </Button>
                    </div>
                  </motion.div>
                ) : status === "fallback" ? (
                  <motion.div
                    key="fallback"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-crimson-950/80 border border-crimson-600 flex items-center justify-center mx-auto text-crimson-400 shadow-glow-crimson">
                      <Mail size={30} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-100">Launch Direct Email</h3>
                    <p className="text-sm text-slate-400 max-w-md mx-auto">
                      {statusMessage}
                    </p>
                    <div className="pt-4 flex flex-wrap gap-3 justify-center">
                      <a
                        href={fallbackUrl}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-crimson-600 text-white font-semibold text-sm hover:bg-crimson-500 transition-all shadow-glow-crimson min-h-[44px]"
                      >
                        <ExternalLink size={16} /> Open Mail Client
                      </a>
                      <Button variant="outline" onClick={() => setStatus("idle")}>
                        Edit Form
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Honeypot field (hidden from view and screen readers) */}
                    <div className="hidden" aria-hidden="true">
                      <input
                        type="text"
                        name="hp"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.hp}
                        onChange={(e) => setForm({ ...form, hp: e.target.value })}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="John Doe"
                        {...field("name")}
                        className={`w-full min-h-[44px] bg-surface-900/90 border rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none transition-all ${
                          errors.name
                            ? "border-crimson-500 ring-1 ring-crimson-500"
                            : "border-white/10 focus:border-crimson-500 focus:ring-1 focus:ring-crimson-500"
                        }`}
                      />
                      {errors.name && <p className="text-xs text-crimson-400 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="john@example.com"
                        {...field("email")}
                        className={`w-full min-h-[44px] bg-surface-900/90 border rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none transition-all ${
                          errors.email
                            ? "border-crimson-500 ring-1 ring-crimson-500"
                            : "border-white/10 focus:border-crimson-500 focus:ring-1 focus:ring-crimson-500"
                        }`}
                      />
                      {errors.email && <p className="text-xs text-crimson-400 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        placeholder="Hello Kishan, I'd like to talk about..."
                        {...field("message")}
                        className={`w-full min-h-[100px] bg-surface-900/90 border rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none transition-all resize-none ${
                          errors.message
                            ? "border-crimson-500 ring-1 ring-crimson-500"
                            : "border-white/10 focus:border-crimson-500 focus:ring-1 focus:ring-crimson-500"
                        }`}
                      />
                      {errors.message && <p className="text-xs text-crimson-400 mt-1">{errors.message}</p>}
                    </div>

                    {status === "error" && (
                      <p className="text-xs text-crimson-400 bg-crimson-950/60 p-3 rounded-lg border border-crimson-800/40">
                        {statusMessage}
                      </p>
                    )}

                    <Button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full justify-center bg-crimson-600 hover:bg-crimson-500 shadow-glow-crimson py-3 text-sm font-semibold flex items-center gap-2 min-h-[44px]"
                    >
                      <Send size={15} />
                      {status === "loading" ? "Transmitting..." : "Send Message"}
                    </Button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
