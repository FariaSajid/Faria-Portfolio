// import { Github, Linkedin, Instagram, Music2, Mail, Code2 } from "lucide-react";
// import { personalInfo } from "@/data/portfolio";

// // Lucide doesn't ship a Pinterest glyph, so a small inline SVG covers it —
// // keeps the same visual treatment as the rest of the icon set.
// function PinterestIcon({ className }: { className?: string }) {
//   return (
//     <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
//       <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.784c0-1.673.968-2.92 2.176-2.92 1.026 0 1.522.77 1.522 1.694 0 1.031-.656 2.573-.996 4.002-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.011-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345c-.09.375-.293 1.194-.332 1.361-.053.223-.174.271-.402.163-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.005 2.35-1.496 3.146 1.126.349 2.317.535 3.554.535 6.62 0 11.987-5.367 11.987-11.987C23.987 5.367 18.62.001 12 .001Z" />
//     </svg>
//   );
// }

// const iconFor: Record<keyof typeof personalInfo.socials, React.ComponentType<{ className?: string }>> = {
//   github: Github,
//   linkedin: Linkedin,
//   leetcode: Code2,
//   instagram: Instagram,
//   pinterest: PinterestIcon,
//   tiktok: Music2,
// };

// const labelFor: Record<keyof typeof personalInfo.socials, string> = {
//   github: "GitHub",
//   linkedin: "LinkedIn",
//   leetcode: "LeetCode",
//   instagram: "Instagram",
//   pinterest: "Pinterest",
//   tiktok: "TikTok",
// };

// export function SocialLinks({ className }: { className?: string }) {
//   const entries = Object.entries(personalInfo.socials) as [
//     keyof typeof personalInfo.socials,
//     string
//   ][];

//   return (
//     <div className={`flex items-center gap-3 ${className ?? ""}`}>
//       {entries.map(([key, url]) => {
//         const IconComponent = iconFor[key];
//         return (
//           <a
//             key={key}
//             href={url}
//             target="_blank"
//             rel="noopener noreferrer"
//             aria-label={labelFor[key]}
//             className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground-muted transition-colors hover:border-accent hover:text-accent"
//           >
//             <IconComponent className="h-5 w-5" />
//           </a>
//         );
//       })}
//       <a
//         href={`mailto:${personalInfo.email}`}
//         aria-label="Email"
//         className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground-muted transition-colors hover:border-accent hover:text-accent"
//       >
//         <Mail className="h-5 w-5" />
//       </a>
//     </div>
//   );
// }

import {
  Bot,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Globe,
  Heart,
  Instagram,
  Linkedin,
  Mail,
  Music2,
  Pin,
  PlayCircle,
  Sprout,
  Terminal,
  Wrench,
  type LucideIcon,
} from "lucide-react";

// Naya icon chahiye ho to yahan import karke is map mein add kar do, phir
// data/portfolio.ts mein wahi naam string ki tarah use karo.
export const iconMap: Record<string, LucideIcon> = {
  Bot,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Globe,
  Heart,
  Instagram,
  Linkedin,
  Mail,
  Music2,
  Pin,
  PlayCircle,
  Sprout,
  Terminal,
  Wrench,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const LucideIconComponent = iconMap[name] ?? Code2;
  return <LucideIconComponent className={className} aria-hidden="true" />;
}