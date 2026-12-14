import { Briefcase, Building2, GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCES } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-[#E8ECE9] bg-white/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Experience & Education"
          title="Practical AI internship & academic foundation."
          subtitle="Applied machine learning workflows paired with a B.Tech specialization in AI & Machine Learning."
        />

        <div className="space-y-6">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="editorial-card relative rounded-xl p-6 sm:p-8"
            >
              <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                {/* Left Role & Organization Meta */}
                <div className="border-b border-[#E8ECE9] pb-5 lg:col-span-5 lg:border-r lg:border-b-0 lg:pr-8 lg:pb-0">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#C5A45B]/45 bg-[#FAF6EC] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#7E6325] uppercase">
                    <Briefcase className="h-3 w-3" aria-hidden="true" />
                    <span>{exp.type}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-medium text-[#252B28]">
                    {exp.role}
                  </h3>

                  <div className="mt-2.5 flex items-center gap-2 text-sm font-semibold text-[#477A65]">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    <span>{exp.organization}</span>
                  </div>

                  <p className="mt-3 font-mono text-xs text-[#858D88]">
                    {exp.periodPlaceholder}
                  </p>
                </div>

                {/* Right Responsibilities */}
                <div className="lg:col-span-7">
                  <h4 className="mb-3 text-xs font-semibold tracking-wider text-[#858D88] uppercase">
                    Key Responsibilities
                  </h4>

                  <ul className="space-y-3">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#4E5752] sm:text-base"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#477A65]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.relatedProjects.length > 0 && (
                    <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#E8ECE9] pt-4">
                      <span className="text-xs font-semibold tracking-wider text-[#858D88] uppercase">
                        Projects Contributed To:
                      </span>
                      {exp.relatedProjects.map((projName) => (
                        <span
                          key={projName}
                          className="rounded-md border border-[#E8ECE9] bg-[#F7F8F6] px-2.5 py-1 font-mono text-xs font-medium text-[#252B28]"
                        >
                          {projName}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}

          {/* Academic Education Card */}
          {EDUCATION.map((edu) => (
            <article
              key={edu.id}
              className="editorial-card rounded-xl p-6 sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 rounded-md border border-[#477A65]/25 bg-[#EEF4F1] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#477A65] uppercase">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Education</span>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#252B28] sm:text-2xl">
                    {edu.institution}
                  </h3>
                  <p className="text-sm font-medium text-[#4E5752] sm:text-base">
                    {edu.degree}
                  </p>
                </div>

                <div className="flex shrink-0 flex-row items-center gap-4 border-t border-[#E8ECE9] pt-4 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                  <span className="font-mono text-xs font-medium text-[#252B28]">
                    {edu.period}
                  </span>
                  <span className="rounded-md border border-[#E8ECE9] bg-[#F7F8F6] px-3 py-1 font-mono text-xs font-semibold text-[#477A65]">
                    {edu.grade}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
