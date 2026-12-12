import { FileText, Github, Globe, Instagram, Linkedin, MessageCircle, type LucideIcon } from "lucide-react";

/** Everything you'll ever edit lives in this file. */
export const profile = {
  name: "Jebril Aabed",
  role: "Software Engineering / Web Developer (MERN Stack) / Tech Content Creator",
  tagline: "Exploring technology, AI, and the ideas behind digital experiences.",
  status: "Available for collaborations",
  /** Personal profile portrait. */
  photo: "/profile.png",
};

export type LinkAccent = "cyan" | "orange" | "neutral";

export type LinkItem = {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  icon: LucideIcon;
  accent?: LinkAccent;
  featured?: boolean;
  download?: boolean;
};

/**
 * Replace each [ADD_...] value. A link still holding a placeholder renders as
 * a disabled "Coming soon" card, so nothing broken ever goes live.
 * WhatsApp format: https://wa.me/<country code + number, digits only>
 * CV: drop your PDF in public/ and use "/cv.pdf", or paste a hosted URL.
 */
export const links: LinkItem[] = [
  {
    id: "portfolio",
    label: "Portfolio",
    subtitle: "Selected work, experiments & digital craft",
    href: "https://jebril-aabed-portfolio.vercel.app/",
    icon: Globe,
    accent: "cyan",
    featured: true,
  },
  {
    id: "github",
    label: "GitHub",
    subtitle: "Open-source & engineering",
    href: "https://github.com/jebrilabed",
    icon: Github,
    accent: "cyan",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    subtitle: "Experience & network",
    href: "https://www.linkedin.com/in/jebril-aabed",
    icon: Linkedin,
    accent: "neutral",
  },
  {
    id: "instagram",
    label: "Instagram",
    subtitle: "Tech content & visual notes",
    href: "https://www.instagram.com/byjebril/",
    icon: Instagram,
    accent: "orange",
  },
  {
    id: "cv",
    label: "CV / Resume",
    subtitle: "Download PDF resume",
    href: "[ADD_CV_URL_OR_LOCAL_PDF_PATH]",
    icon: FileText,
    accent: "neutral",
    download: true,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    subtitle: "Direct conversation",
    href: "https://wa.me/qr/OK4HMSQXWPT2C1",
    icon: MessageCircle,
    accent: "cyan",
  },
];
