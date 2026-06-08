import { motion } from "motion/react";
import { useState } from "react";
import { Section, SectionHeader } from "./Section";
import { Mail, MapPin, Github, Linkedin, Twitter, Send } from "lucide-react";

const contactInfo = [
  { icon: Mail, label: "Email", value: "sehrawatpriya430@gmail.com" },
  { icon: MapPin, label: "Location", value: "Jhajjar, Haryana, India" },
  { icon: Linkedin, label: "LinkedIn", value: "in/priya-sehrawat-310a18289" },
  { icon: Github, label: "GitHub", value: "@Priya430136" },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <Section id="contact">
      <SectionHeader
        eyebrow="Get in touch"
        title={<>Let's build <span className="text-gradient">something great</span></>}
        description="Have a project in mind, an opportunity to share, or just want to say hi? My inbox is always open."
      />

      <div className="grid lg:grid-cols-5 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 glass rounded-3xl p-8 flex flex-col"
        >
          <h3 className="font-display text-2xl font-semibold mb-6">Contact info</h3>
          <div className="space-y-4 flex-1">
            {contactInfo.map((c) => (
              <div key={c.label} className="flex items-start gap-3">
                <div className="size-10 rounded-xl glass-strong grid place-items-center text-brand-pink">
                  <c.icon size={16} />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    {c.label}
                  </div>
                  <div className="font-medium">{c.value}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-white/10 flex gap-3">
            {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
              <a
                key={i}
                href={i === 0 ? "https://github.com/Priya430136" : i === 1 ? "https://linkedin.com/in/priya-sehrawat-310a18289" : "#"}
                className="size-10 grid place-items-center rounded-full glass-strong hover:bg-white/10 hover:scale-110 transition-all text-muted-foreground hover:text-foreground"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            setTimeout(() => setSent(false), 3000);
          }}
          className="lg:col-span-3 glass rounded-3xl p-8 space-y-5"
        >
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                Name
              </label>
              <input
                required
                type="text"
                className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary focus:bg-white/10 transition-colors"
                placeholder="Jane Doe"
              />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                Email
              </label>
              <input
                required
                type="email"
                className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary focus:bg-white/10 transition-colors"
                placeholder="you@company.com"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
              Subject
            </label>
            <input
              type="text"
              className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary focus:bg-white/10 transition-colors"
              placeholder="Let's talk about..."
            />
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
              Message
            </label>
            <textarea
              required
              rows={5}
              className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary focus:bg-white/10 transition-colors resize-none"
              placeholder="Tell me about your idea..."
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-brand text-white font-medium shadow-glow hover:shadow-glow-pink hover:scale-105 transition-all"
          >
            <Send size={16} />
            {sent ? "Message sent!" : "Send message"}
          </button>
        </motion.form>
      </div>
    </Section>
  );
}