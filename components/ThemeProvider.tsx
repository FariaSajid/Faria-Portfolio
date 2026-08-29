import { personalInfo } from "@/data/portfolio";
import { Icon } from "@/components/icon-map";

export function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <p className="mb-2 font-mono text-sm text-teal">01 · about</p>
        <h2 className="font-display text-4xl font-semibold text-foreground">
          A little about me
        </h2>

        <div className="mt-10 space-y-5 text-lg leading-relaxed text-foreground-muted">
          {personalInfo.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          {personalInfo.funFacts.map((fact) => (
            <div
              key={fact.label}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-3"
            >
              <Icon name={fact.icon} className="h-5 w-5 text-accent" />
              <span className="font-mono text-sm text-foreground">
                {fact.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
