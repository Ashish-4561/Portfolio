import {
  Brain,
  Code2,
  Cpu,
  Database,
  Layers,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import type { SkillCategory } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const ICON_MAP: Record<SkillCategory['iconKey'], ReactNode> = {
  code: <Code2 className="h-4 w-4" aria-hidden="true" />,
  brain: <Brain className="h-4 w-4" aria-hidden="true" />,
  cpu: <Cpu className="h-4 w-4" aria-hidden="true" />,
  layers: <Layers className="h-4 w-4" aria-hidden="true" />,
  layout: <Layout className="h-4 w-4" aria-hidden="true" />,
  server: <Server className="h-4 w-4" aria-hidden="true" />,
  database: <Database className="h-4 w-4" aria-hidden="true" />,
  wrench: <Wrench className="h-4 w-4" aria-hidden="true" />,
};

export function Skills() {
  const primaryCategories = SKILL_CATEGORIES.slice(0, 6);
  const secondaryCategories = SKILL_CATEGORIES.slice(6);

  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Technical Skills"
          title="Core technologies & engineering toolkit."
          subtitle="Organized by layer across AI/ML, LLM & Agentic systems, full-stack development, and developer tooling."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {primaryCategories.map((category) => (
            <div key={category.id} className="editorial-card rounded-xl p-6">
              <div className="mb-4 flex items-center justify-between border-b border-[#E8ECE9] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF4F1] text-[#477A65]">
                    {ICON_MAP[category.iconKey]}
                  </span>
                  <h3 className="text-sm font-semibold tracking-wide text-[#252B28]">
                    {category.name}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#858D88]">
                  {category.items.length}
                </span>
              </div>

              <ul className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-[#E8ECE9] bg-[#F7F8F6] px-3 py-1.5 text-xs font-medium text-[#252B28] transition-colors hover:border-[#477A65]/40 hover:bg-[#EEF4F1]/60"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Balanced 2-Column Row for Databases & Developer Tools */}
        {secondaryCategories.length > 0 && (
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {secondaryCategories.map((category) => (
              <div key={category.id} className="editorial-card rounded-xl p-6">
                <div className="mb-4 flex items-center justify-between border-b border-[#E8ECE9] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF4F1] text-[#477A65]">
                      {ICON_MAP[category.iconKey]}
                    </span>
                    <h3 className="text-sm font-semibold tracking-wide text-[#252B28]">
                      {category.name}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#858D88]">
                    {category.items.length}
                  </span>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-[#E8ECE9] bg-[#F7F8F6] px-3 py-1.5 text-xs font-medium text-[#252B28] transition-colors hover:border-[#477A65]/40 hover:bg-[#EEF4F1]/60"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
