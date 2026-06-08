import { motion } from "motion/react";
import { Section, SectionHeader } from "./Section";
import { Award, BadgeCheck, GraduationCap, Trophy, Medal, Star, ExternalLink } from "lucide-react";
import servicenowCert from "@/assets/servicenow.asset.json";
import nptel1 from "@/assets/nptel_1.asset.json";
import nptel2 from "@/assets/nptel_2.asset.json";

const items = [
  { icon: BadgeCheck, title: "ServiceNow System Administrator Virtual Internship", desc: "AICTE • ServiceNow University • SmartBridge • 2026 — Completed a virtual internship covering ServiceNow administration, workflow automation, reporting, and ITSM fundamentals, with preparation for the CSA certification.", href: servicenowCert.url },
  { icon: Award, title: "IBM Data Analyst Professional Certificate", desc: "IBM • Coursera • 2026 — Completed IBM's professional certification covering Excel, SQL, Python, data visualization, databases, and analytics for real-world business problems.", href: "https://coursera.org/share/aaf0b334278fb62d20d7ae9e52a200f7" },
  { icon: GraduationCap, title: "The Bits and Bytes of Computer Networking", desc: "Google • Coursera • 2025— Learned networking fundamentals including TCP/IP, DNS, routing, network protocols, troubleshooting, and internet architecture.", href: "https://coursera.org/share/4681da9f847ca0403a981a79628a16f9" },
  { icon: Trophy, title: "Introduction to Machine Learning", desc: "NPTEL • 2025 - Completed foundational training in machine learning, covering supervised learning, classification, regression, model evaluation, and predictive analytics.", href: nptel1.url },
  { icon: Medal, title: "Marketing Analytics", desc: "NPTEL • 2026 - Learned data-driven marketing techniques, customer analytics, market segmentation, forecasting, and business decision-making using analytical methods.", href: nptel2.url },
];

export function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeader
        eyebrow="Credentials"
        title={<>Certifications & <span className="text-gradient">Achievements</span></>}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((it, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="glass rounded-2xl p-6 hover:shadow-glow transition-shadow"
          >
            <div className="size-11 rounded-xl bg-gradient-brand grid place-items-center shadow-glow mb-4">
              <it.icon size={18} className="text-white" />
            </div>
            <h3 className="font-display text-lg font-semibold">{it.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
            <a
              href={it.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:bg-white/10 hover:text-foreground"
            >
              <ExternalLink size={12} />
              Open credential
            </a>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}