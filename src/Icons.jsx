import React from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  Cloud,
  Code,
  Compass,
  Database,
  Download,
  GitBranch,
  GitCommitHorizontal,
  GitMerge,
  GitPullRequest,
  GraduationCap,
  Languages,
  Lock,
  MapPin,
  Menu,
  Monitor,
  Moon,
  Pause,
  Play,
  School,
  Sparkles,
  Sun,
  Users,
  X,
} from "lucide-react";

// One stroke weight and one optical size across the whole site.
const strokeWidth = 1.7;

const icons = {
  pin: MapPin,
  branch: GitBranch,
  code: Code,
  screen: Monitor,
  cloud: Cloud,
  book: BookOpen,
  badge: BadgeCheck,
  sun: Sun,
  moon: Moon,
  download: Download,
  arrowDown: ArrowDown,
  arrowUpRight: ArrowUpRight,
  menu: Menu,
  close: X,
  briefcase: Briefcase,
  graduation: GraduationCap,
  school: School,
  languages: Languages,
  users: Users,
  pullRequest: GitPullRequest,
  compass: Compass,
  check: Check,
  chevronDown: ChevronDown,
  pause: Pause,
  play: Play,
  arrowRight: ArrowRight,
  database: Database,
  commit: GitCommitHorizontal,
  merge: GitMerge,
  lock: Lock,
  sparkles: Sparkles,
};

const brands = {
  github:
    "M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.16-.02-2.1-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.18-1.49 3.14-1.18 3.14-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z",
  linkedin:
    "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.55V9h3.57v11.45Z",
  x: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z",
};

export default function Icon({
  name,
  size = 20,
  strokeWidth: weight = strokeWidth,
  className,
}) {
  if (brands[name]) {
    return (
      <svg
        aria-hidden="true"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
      >
        <path d={brands[name]} />
      </svg>
    );
  }

  const Glyph = icons[name];
  if (!Glyph) return null;

  return (
    <Glyph
      aria-hidden="true"
      size={size}
      strokeWidth={weight}
      className={className}
    />
  );
}
