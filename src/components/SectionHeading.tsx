import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({ eyebrow, title, lead, align = "left", className = "" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "text-center mx-auto" : ""} max-w-3xl mb-12 ${className}`}>
      {eyebrow && <p className={`eyebrow mb-4 ${centered ? "justify-center" : ""}`}>{eyebrow}</p>}
      <h2 className="section-title mb-4">{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}
