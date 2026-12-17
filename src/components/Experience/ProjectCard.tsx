"use client";

import { ChevronDownIcon } from "@/assets/icons/UiIcons";
import { ReactNode, useState } from "react";

export type BulletGroup = {
  title?: string;
  items: ReactNode[];
};

type Props = {
  title?: string;
  role?: string;
  period?: string;
  description?: string;
  links?: ReactNode;
  stack: string[];
  groups: BulletGroup[];
  /** How many bullets stay visible while collapsed (across all groups) */
  visible?: number;
  showMoreLabel: string;
  showLessLabel: string;
};

const ProjectCard = ({
  title,
  role,
  period,
  description,
  links,
  stack,
  groups,
  visible = 4,
  showMoreLabel,
  showLessLabel,
}: Props) => {
  const [expanded, setExpanded] = useState(false);
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const collapsible = total > visible;

  // Keep groups in order and cut the bullets once the budget runs out
  const limit = expanded || !collapsible ? total : visible;
  const shownGroups: BulletGroup[] = [];
  for (let gi = 0, used = 0; gi < groups.length && used < limit; gi++) {
    const items = groups[gi].items.slice(0, limit - used);
    used += items.length;
    shownGroups.push({ ...groups[gi], items });
  }

  return (
    <article className="card p-5 md:p-6">
      {(title || links) && (
        <header className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-1">
            {title && (
              <h4 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-semibold text-white">
                {title}
                {period && (
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                    {period}
                  </span>
                )}
              </h4>
            )}
            {role && <p className="text-sm text-slate-300">{role}</p>}
            {description && <p className="text-sm text-slate-500">{description}</p>}
          </div>
          {links && <div className="flex shrink-0 flex-wrap gap-2">{links}</div>}
        </header>
      )}

      {stack.length > 0 && (
        <ul className="mb-5 flex flex-wrap gap-1.5">
          {stack.map((tag) => (
            <li key={tag} className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-400">
              {tag}
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-col gap-5">
        {shownGroups.map((group, gi) => (
          <div key={gi} className="flex flex-col gap-3">
            {group.title && (
              <h5 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">{group.title}</h5>
            )}
            <ul className="flex flex-col gap-3 text-[14.5px] leading-relaxed text-slate-400">
              {group.items.map((bullet, i) => (
                <li key={i} className="relative pl-5">
                  <span className="absolute top-[0.6em] left-0 h-1.5 w-1.5 rounded-full bg-secondary/70" />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {collapsible && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-secondary transition hover:text-white"
        >
          {expanded ? showLessLabel : showMoreLabel}
          <ChevronDownIcon width={16} height={16} className={`transition ${expanded ? "rotate-180" : ""}`} />
        </button>
      )}
    </article>
  );
};

export default ProjectCard;
