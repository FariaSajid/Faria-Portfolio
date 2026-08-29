import { skillCategories, softSkills } from "@/data/portfolio";
import { Icon } from "@/components/icon-map";

export function Skills() {
  return (
    <section id="skills" className="bg-background-elevated px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 font-mono text-sm text-teal">02 · skills</p>
        <h2 className="font-display text-4xl font-semibold text-foreground">
          What I work with
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {skillCategories.map((category) => (
            <div
              key={category.category}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-thulian/15">
                  <Icon name={category.icon} className="h-5 w-5 text-thulian" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {category.category}
                </h3>
              </div>

              <ul className="space-y-4">
                {category.skills.map((skill) => (
                  <li key={skill.name}>
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-sm text-foreground-muted">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-foreground-muted">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-thulian to-teal"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Soft skills — no percentages, just tags */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="font-mono text-sm text-foreground-muted">
            also brings:
          </span>
          {softSkills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-dusty-rose/40 bg-dusty-rose/10 px-4 py-1.5 text-sm text-rosewood dark:text-thulian-soft"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
