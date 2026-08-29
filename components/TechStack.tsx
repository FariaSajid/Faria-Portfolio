import { personalInfo } from "@/data/portfolio";
import { SocialLinks } from "@/components/SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="font-mono text-sm text-foreground-muted">
          &copy; {new Date().getFullYear()} {personalInfo.name}. Built with
          Next.js &amp; a lot of coffee.
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}
