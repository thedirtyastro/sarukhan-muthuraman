import { Github, Linkedin, Twitter, Instagram } from "lucide-react";
import { socials } from "@/lib/content";

const iconMap: Record<string, React.ElementType> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  X: Twitter,
  Instagram: Instagram,
};

const colorMap: Record<string, string> = {
  GitHub: "hover:text-[#333]",
  LinkedIn: "hover:text-[#0A66C2]",
  X: "hover:text-[#000]",
  Instagram: "hover:text-[#E1306C]",
};

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-row gap-5 ${className}`}>
      {socials.map((s) => {
        const Icon = iconMap[s.label];
        return (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={s.label}
            className={`text-ink-muted transition-colors duration-300 ${colorMap[s.label] ?? "hover:text-ink"}`}
          >
            {Icon && <Icon size={20} strokeWidth={1.5} />}
          </a>
        );
      })}
    </div>
  );
}
