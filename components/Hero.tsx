import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { SocialLinks } from "@/components/SocialLinks";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pb-24 pt-16 md:pt-24">
      {/* ambient decorative thread shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-thulian/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-40 h-72 w-72 rounded-full bg-teal/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
        {/* Left: intro text */}
        <div className="min-w-0"> 
          <p className="mb-4 font-mono text-sm text-teal">
            <span className="text-dusty-rose">const</span> greeting = &quot;hey, I&apos;m&quot;;
          </p>
          <h1 className="font-display text-5xl font-semibold leading-[1.05] text-foreground md:text-6xl">
            {personalInfo.name}
          </h1>
          <p className="mt-4 font-display text-2xl italic text-accent">
            {personalInfo.role}
          </p>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-foreground-muted">
            {personalInfo.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group flex items-center gap-2 rounded-full bg-thulian px-6 py-3 font-medium text-white transition-transform hover:scale-105"
            >
              View my work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="rounded-full border border-border px-6 py-3 font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Get in touch
            </a>
          </div>

          <SocialLinks className="mt-8" />
        </div>

        {/* Right: signature "stitched code editor" card with photo sticker */}
        <div className="relative float-thread min-w-0">
          {/* profile photo, stuck on like a real laptop sticker */}
          <div className="absolute -top-8 -right-4 z-10 w-28 rotate-[9deg] sm:w-32 md:-right-8 md:w-36">
            <Image
              src={personalInfo.profileImage}
              alt={`${personalInfo.name} — illustrated portrait`}
              width={300}
              height={300}
              priority
              className="w-full drop-shadow-xl"
            />
          </div>

          <div className="stitched-border rounded-3xl bg-editor-bg p-2 shadow-2xl">
            <div className="rounded-[1.25rem] bg-editor-bg p-6">
              {/* window chrome */}
              <div className="mb-4 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-thulian" />
                <span className="h-3 w-3 rounded-full bg-dusty-rose" />
                <span className="h-3 w-3 rounded-full bg-teal" />
                <span className="ml-3 font-mono text-xs text-editor-fg/50">
                  faria.ts
                </span>
              </div>

              <pre className="overflow-x-auto font-mono text-sm leading-relaxed text-editor-fg">
                <code>
                  <span className="text-teal-soft">const</span>{" "}
                  <span className="text-thulian-soft">faria</span> = {"{"}
                  {"\n"}
                  {"  "}
                  <span className="text-dusty-rose">role</span>:{" "}
                  <span className="text-teal-soft">
                    &quot;Frontend Dev&quot;
                  </span>
                  ,{"\n"}
                  {"  "}
                  <span className="text-dusty-rose">loves</span>: [
                  <span className="text-teal-soft">&quot;React&quot;</span>,{" "}
                  <span className="text-teal-soft">&quot;TypeScript&quot;</span>,{" "}
                  <span className="text-teal-soft">&quot;C++&quot;</span>,{" "}
                  <span className="text-teal-soft">&quot;crochet&quot;</span>],
                  {"\n"}
                  {"  "}
                  <span className="text-dusty-rose">foundation</span>:{" "}
                  <span className="text-teal-soft">&quot;DSA &amp; OOP&quot;</span>
                  ,{"\n"}
                  {"  "}
                  <span className="text-dusty-rose">status</span>:{" "}
                  <span className="text-teal-soft">
                    &quot;open to opportunities&quot;
                  </span>
                  ,{"\n"}
                  {"}"};
                  {"\n"}
                  <span className="caret-blink text-thulian-soft">▍</span>
                </code>
              </pre>
            </div>
          </div>

          {/* small floating badge, crochet-adjacent detail */}
          <div className="absolute -bottom-5 -left-5 rounded-2xl bg-card px-4 py-3 shadow-lg stitched-border">
            <p className="font-mono text-xs text-foreground-muted">
              status: <span className="text-brook">● online</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
