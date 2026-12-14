import { useEffect, useRef } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  Star,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import type { ProjectItem } from '../types/portfolio';
import { isConfiguredValue } from '../utils/links';
import { ProjectMedia } from './ProjectMedia';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocused?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasRepo = isConfiguredValue(project.repoUrl);
  const hasLive = isConfiguredValue(project.liveUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#252B28]/45 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#E8ECE9] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#E8ECE9] bg-white/95 px-6 py-4 backdrop-blur-xs sm:px-8 sm:py-5">
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-medium text-[#477A65]">
                PROJECT {project.index}
              </span>
              <span className="text-xs font-semibold tracking-wider text-[#858D88] uppercase">
                / {project.category}
              </span>
              {project.isFeaturedMain && (
                <span className="inline-flex items-center gap-1 rounded bg-[#EEF4F1] px-2 py-0.5 text-[11px] font-semibold text-[#477A65]">
                  <Star className="h-3 w-3 fill-[#477A65]" aria-hidden="true" />
                  <span>Main Featured</span>
                </span>
              )}
              {project.isTeamProject && (
                <span className="inline-flex items-center gap-1 rounded border border-[#C5A45B]/45 bg-[#FAF6EC] px-2 py-0.5 text-[11px] font-semibold text-[#7E6325]">
                  <Users className="h-3 w-3" aria-hidden="true" />
                  <span>TEAM PROJECT</span>
                </span>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="font-serif text-2xl font-medium text-[#252B28] sm:text-3xl"
            >
              {project.name}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E8ECE9] bg-[#F7F8F6] text-[#252B28] transition-colors hover:bg-[#EEF4F1] hover:text-[#477A65]"
            aria-label="Close project details"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-7 px-6 py-6 sm:px-8 sm:py-7">
          <ProjectMedia
            index={project.index}
            name={project.name}
            category={project.category}
            imageUrl={project.imageUrl}
            imageAlt={project.imageAlt}
            placeholderHint={project.imagePlaceholderHint}
            aspectClass="aspect-[16/9]"
          />

          {/* Project Overview */}
          <div>
            <h4 className="mb-2 text-xs font-semibold tracking-wider text-[#858D88] uppercase">
              Project Overview
            </h4>
            <p className="text-sm leading-relaxed text-[#252B28] sm:text-base">
              {project.shortDescription}
            </p>
          </div>

          {/* Problem & Objective */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E8ECE9] bg-[#F7F8F6] p-5">
              <h4 className="mb-2 text-xs font-semibold tracking-wider text-[#477A65] uppercase">
                Problem Statement
              </h4>
              <p className="text-sm leading-relaxed text-[#4E5752]">
                {project.problemStatement}
              </p>
            </div>
            <div className="rounded-xl border border-[#E8ECE9] bg-[#F7F8F6] p-5">
              <h4 className="mb-2 text-xs font-semibold tracking-wider text-[#477A65] uppercase">
                Project Objective
              </h4>
              <p className="text-sm leading-relaxed text-[#4E5752]">
                {project.objective}
              </p>
            </div>
          </div>

          {/* Key Features / Modules */}
          <div>
            <h4 className="mb-3 text-xs font-semibold tracking-wider text-[#858D88] uppercase">
              {project.featuresTitle}
            </h4>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature.label}
                  className="flex items-start justify-between gap-2 rounded-lg border border-[#E8ECE9] bg-white px-3.5 py-2.5 text-sm text-[#252B28]"
                >
                  <span className="flex items-start gap-2.5">
                    {feature.planned ? (
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A45B]"
                        aria-hidden="true"
                      />
                    ) : (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#477A65]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{feature.label}</span>
                  </span>
                  {feature.planned && (
                    <span className="shrink-0 rounded border border-[#C5A45B]/45 bg-[#FAF6EC] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-[#7E6325] uppercase">
                      Planned
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Individual Contributions */}
          <div className="rounded-xl border border-[#477A65]/25 bg-[#EEF4F1]/45 p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h4 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#477A65] uppercase">
                <UserCheck className="h-4 w-4" aria-hidden="true" />
                <span>My Individual Contribution</span>
              </h4>
              {project.isTeamProject && (
                <span className="font-mono text-[11px] font-medium text-[#7E6325]">
                  Scoped within Team Project
                </span>
              )}
            </div>

            {project.individualContributions.length > 0 ? (
              <ul className="space-y-2">
                {project.individualContributions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#252B28]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#477A65]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm leading-relaxed text-[#4E5752]">
                {project.contributionNote}
              </p>
            )}

            {project.individualContributions.length > 0 &&
              project.contributionNote && (
                <p className="mt-3 border-t border-[#477A65]/15 pt-3 text-xs leading-relaxed text-[#4E5752]">
                  {project.contributionNote}
                </p>
              )}
          </div>

          {/* Technical / Editable Notes */}
          {(project.technicalNote || project.editableFieldsNote) && (
            <div className="space-y-2 rounded-lg border border-[#E8ECE9] bg-[#F7F8F6] p-4 text-xs leading-relaxed text-[#4E5752]">
              {project.technicalNote && (
                <p className="flex items-start gap-2">
                  <Info
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#477A65]"
                    aria-hidden="true"
                  />
                  <span>{project.technicalNote}</span>
                </p>
              )}
              {project.editableFieldsNote && (
                <p className="flex items-start gap-2 text-[#525B56]">
                  <Info
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A45B]"
                    aria-hidden="true"
                  />
                  <span>{project.editableFieldsNote}</span>
                </p>
              )}
            </div>
          )}

          {/* Technologies Used */}
          <div>
            <h4 className="mb-3 text-xs font-semibold tracking-wider text-[#858D88] uppercase">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#E8ECE9] bg-[#F7F8F6] px-3 py-1.5 font-mono text-xs font-medium text-[#252B28]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Links (shown only when real URLs are supplied) */}
          {(hasRepo || hasLive) && (
            <div className="flex flex-wrap items-center gap-3 border-t border-[#E8ECE9] pt-5">
              {hasRepo && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E8ECE9] bg-white px-4 py-2 text-sm font-semibold text-[#252B28] transition-colors hover:border-[#477A65] hover:text-[#477A65]"
                >
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                  <span>View Repository</span>
                </a>
              )}
              {hasLive && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#477A65] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#386352]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Live Preview</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
