import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 mt-20">
      <div className="mx-auto max-w-7xl px-6 py-12 grid md:grid-cols-3 gap-10 items-start">
        <div>
          <div className="flex items-center gap-2">
            <span className="size-8 rounded-lg bg-gradient-brand grid place-items-center font-display font-bold text-white shadow-glow">
              D
            </span>
            <span className="font-display font-semibold tracking-tight">
              dev<span className="text-gradient">.folio</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">
            Building thoughtful software with care, craft, and curiosity.
          </p>
        </div>

        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            Quick links
          </div>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {[
              ["About", "#about"],
              ["Skills", "#skills"],
              ["Projects", "#projects"],
              ["Experience", "#experience"],
              ["Achievements", "#achievements"],
              ["Contact", "#contact"],
            ].map(([l, h]) => (
              <li key={l}>
                <a href={h} className="text-muted-foreground hover:text-foreground transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            Elsewhere
          </div>
          <div className="flex gap-2">
            {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="size-10 grid place-items-center rounded-full glass hover:bg-white/10 hover:scale-110 transition-all text-muted-foreground hover:text-foreground"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Alex Carter. Crafted with care.</div>
          <div className="font-mono">Designed & built in dark mode.</div>
        </div>
      </div>
    </footer>
  );
}