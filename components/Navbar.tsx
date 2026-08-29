import { techStack as techStackBadges } from "@/data/portfolio";

export function TechStack() {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-5xl text-center">
        <p className="mb-2 font-mono text-sm text-teal">tech stack</p>
        <h2 className="font-display text-3xl font-semibold text-foreground">
          Tools I&apos;ve worked with
        </h2>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {techStackBadges.map((tech) => (
            // These are externally-hosted, dynamically-sized SVG badges from
            // shields.io — next/image's optimizer doesn't apply here.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={tech.name}
              src={tech.badge}
              alt={tech.name}
              className="h-7 rounded-md transition-transform hover:scale-110"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
