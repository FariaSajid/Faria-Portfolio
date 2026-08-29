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
