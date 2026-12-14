import { ArrowUpRight, Star, Users } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { ProjectMedia } from './ProjectMedia';
import { SectionHeader } from './SectionHeader';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectBadges({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.isFeaturedMain && (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#477A65]/25 bg-[#EEF4F1] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#477A65] uppercase">
          <Star className="h-3 w-3 fill-[#477A65]" aria-hidden="true" />
          <span>Main Featured Project</span>
        </span>
      )}
      {project.isTeamProject && (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#C5A45B]/45 bg-[#FAF6EC] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#7E6325] uppercase">
          <Users className="h-3 w-3" aria-hidden="true" />
          <span>TEAM PROJECT</span>
        </span>
      )}
    </div>
  );
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const featuredProject = PROJECTS.find((p) => p.isFeaturedMain);
  const secondaryProjects = PROJECTS.filter((p) => !p.isFeaturedMain);

  return (
    <section
      id="projects"
      className="border-y border-[#E8ECE9] bg-white/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Featured Projects"
          title="Selected engineering & AI/ML work."
          subtitle="Clear separation of system scope, planned capabilities, and individual vs. team contributions."
        />

        {/* Lead Featured Project: Atri EMS */}
        {featuredProject && (
          <article className="editorial-card editorial-card-interactive group mb-8 rounded-xl p-6 sm:p-8">
            <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-9">
              <div className="lg:col-span-5">
                <ProjectMedia
                  index={featuredProject.index}
                  name={featuredProject.name}
                  category={featuredProject.category}
                  imageUrl={featuredProject.imageUrl}
                  imageAlt={featuredProject.imageAlt}
                  placeholderHint={featuredProject.imagePlaceholderHint}
                  aspectClass="aspect-[16/11]"
                />
              </div>

              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-medium text-[#477A65]">
                        {featuredProject.index}
                      </span>
                      <span className="text-xs font-semibold tracking-wider text-[#858D88] uppercase">
                        {featuredProject.category}
                      </span>
                    </div>
                    <ProjectBadges project={featuredProject} />
                  </div>

                  <h3 className="font-serif text-2xl font-medium text-[#252B28] sm:text-3xl">
                    {featuredProject.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#4E5752] sm:text-base">
                    {featuredProject.shortDescription}
                  </p>

                  {featuredProject.technicalNote && (
                    <p className="mt-3 rounded-lg border border-[#E8ECE9] bg-[#F7F8F6] px-3.5 py-2.5 text-xs leading-relaxed text-[#4E5752]">
                      <span className="font-semibold text-[#477A65]">
                        Local AI Assistant:
                      </span>{' '}
                      {featuredProject.technicalNote}
                    </p>
                  )}
                </div>

                <div className="mt-6">
                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {featuredProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#E8ECE9] bg-[#F7F8F6] px-2.5 py-1 font-mono text-[11px] font-medium text-[#252B28]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(featuredProject)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#477A65] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#386352]"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Projects 02 - 04 Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {secondaryProjects.map((project) => (
            <article
              key={project.id}
              className="editorial-card editorial-card-interactive group flex flex-col justify-between rounded-xl p-5 sm:p-6"
            >
              <div>
                <div className="mb-4">
                  <ProjectMedia
                    index={project.index}
                    name={project.name}
                    category={project.category}
                    imageUrl={project.imageUrl}
                    imageAlt={project.imageAlt}
                    placeholderHint={project.imagePlaceholderHint}
                    aspectClass="aspect-[16/10]"
                  />
                </div>

                <div className="mb-3 flex min-h-6 flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-medium text-[#477A65]">
                      {project.index}
                    </span>
                    <span className="text-[11px] font-semibold tracking-wider text-[#858D88] uppercase">
                      {project.category}
                    </span>
                  </div>
                  {(project.isTeamProject || project.isFeaturedMain) && (
                    <ProjectBadges project={project} />
                  )}
                </div>

                <h3 className="font-serif text-xl font-medium text-[#252B28] sm:text-2xl">
                  {project.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#4E5752]">
                  {project.shortDescription}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E8ECE9] pt-4">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#E8ECE9] bg-[#F7F8F6] px-2 py-0.5 font-mono text-[11px] font-medium text-[#252B28]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#E8ECE9] bg-[#F7F8F6] px-4 py-2.5 text-sm font-semibold text-[#252B28] transition-colors hover:border-[#477A65] hover:bg-[#EEF4F1] hover:text-[#477A65]"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
