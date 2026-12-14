import {
  ArrowRight,
  ArrowUpRight,
  FileDown,
  Mail,
  MapPin,
  User,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PROFILE_DATA } from '../data/portfolio';
import type { SectionId } from '../types/portfolio';
import { isConfiguredValue, resolveAssetPath } from '../utils/links';

interface HeroProps {
  onNavigate: (sectionId: SectionId) => void;
  onPlaceholderNotice: (label: string) => void;
}

export function Hero({ onNavigate, onPlaceholderNotice }: HeroProps) {
  const { name, headline, roleLine, location, profileImageUrl, links } =
    PROFILE_DATA;

  const hasProfileImage = isConfiguredValue(profileImageUrl);
  const hasResume = isConfiguredValue(links.resumeUrl);
  const hasGithub = isConfiguredValue(links.githubUrl);
  const hasLinkedin = isConfiguredValue(links.linkedinUrl);
  const resolvedProfileImage = resolveAssetPath(profileImageUrl);
  const resolvedResumeUrl = resolveAssetPath(links.resumeUrl);

  return (
    <section
      id="home"
      className="relative border-b border-[#E8ECE9] bg-[#F7F8F6] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Intro Column */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E8ECE9] bg-white px-3.5 py-1.5 text-xs font-medium text-[#252B28] shadow-2xs">
                <span
                  className="h-2 w-2 rounded-full bg-[#477A65]"
                  aria-hidden="true"
                />
                <span>Available for Internships &amp; Entry-Level Roles</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#858D88]">
                <MapPin className="h-3.5 w-3.5 text-[#C5A45B]" aria-hidden="true" />
                <span>{location}</span>
              </span>
            </div>

            <p className="mb-3 font-mono text-xs font-medium tracking-[0.22em] text-[#477A65] uppercase">
              {name}
            </p>

            <h1 className="font-serif text-4xl leading-[1.12] font-medium tracking-tight text-[#252B28] sm:text-5xl lg:text-[3.5rem]">
              {headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed font-medium text-[#4E5752] sm:text-lg">
              {roleLine}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#477A65] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#386352]"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {hasResume ? (
                <a
                  href={resolvedResumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E8ECE9] bg-white px-5 py-3 text-sm font-semibold text-[#252B28] shadow-2xs transition-colors hover:border-[#477A65]/40 hover:bg-[#EEF4F1]/60"
                >
                  <FileDown className="h-4 w-4 text-[#477A65]" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onPlaceholderNotice('Resume PDF')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E8ECE9] bg-white px-5 py-3 text-sm font-semibold text-[#252B28] shadow-2xs transition-colors hover:border-[#477A65]/40 hover:bg-[#EEF4F1]/60"
                >
                  <FileDown className="h-4 w-4 text-[#477A65]" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 rounded-lg border border-transparent px-4 py-3 text-sm font-semibold text-[#477A65] transition-colors hover:bg-[#EEF4F1]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social / Profile Links Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#E8ECE9] pt-6">
              <span className="text-xs font-semibold tracking-wider text-[#858D88] uppercase">
                Profiles
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                {hasGithub ? (
                  <a
                    href={links.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E8ECE9] bg-white px-3.5 py-2 text-xs font-medium text-[#252B28] shadow-2xs transition-colors hover:border-[#477A65]/50 hover:bg-[#EEF4F1]/50 hover:text-[#477A65]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3 text-[#858D88]" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onPlaceholderNotice('GitHub Profile URL')}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E8ECE9] bg-white px-3.5 py-2 text-xs font-medium text-[#525B56] transition-colors hover:border-[#C5A45B]/60 hover:text-[#252B28]"
                    title="Editable placeholder — add your GitHub URL in src/data/portfolio.ts"
                  >
                    <GitHubIcon className="h-3.5 w-3.5 text-[#858D88]" aria-hidden="true" />
                    <span>GitHub</span>
                    <span className="rounded bg-[#F7F8F6] px-1.5 py-0.5 font-mono text-[10px] text-[#858D88]">
                      Add URL
                    </span>
                  </button>
                )}

                {hasLinkedin ? (
                  <a
                    href={links.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E8ECE9] bg-white px-3.5 py-2 text-xs font-medium text-[#252B28] shadow-2xs transition-colors hover:border-[#477A65]/50 hover:bg-[#EEF4F1]/50 hover:text-[#477A65]"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3 w-3 text-[#858D88]" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onPlaceholderNotice('LinkedIn Profile URL')}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E8ECE9] bg-white px-3.5 py-2 text-xs font-medium text-[#525B56] transition-colors hover:border-[#C5A45B]/60 hover:text-[#252B28]"
                    title="Editable placeholder — add your LinkedIn URL in src/data/portfolio.ts"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5 text-[#858D88]" aria-hidden="true" />
                    <span>LinkedIn</span>
                    <span className="rounded bg-[#F7F8F6] px-1.5 py-0.5 font-mono text-[10px] text-[#858D88]">
                      Add URL
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Dedicated Profile Portrait Placeholder Column */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="editorial-card relative mx-auto max-w-sm rounded-xl p-3 sm:p-4">
              {/* Subtle gold corner accent */}
              <div
                className="pointer-events-none absolute -top-2 -right-2 h-6 w-6 rounded-tr-xl border-t-2 border-r-2 border-[#C5A45B]/60"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-2 -left-2 h-6 w-6 rounded-bl-xl border-b-2 border-l-2 border-[#477A65]/50"
                aria-hidden="true"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-[#E8ECE9] bg-[#F7F8F6]">
                {hasProfileImage ? (
                  <img
                    src={resolvedProfileImage}
                    alt={PROFILE_DATA.profileImageAlt}
                    className="h-full w-full object-cover object-[50%_25%]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-between p-6 text-center">
                    <div className="flex w-full items-center justify-between font-mono text-[11px] text-[#858D88]">
                      <span>PORTRAIT</span>
                      <span className="text-[#477A65]">00 / PROFILE</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border border-[#E8ECE9] bg-white shadow-2xs">
                        <User
                          className="h-10 w-10 text-[#477A65]/75"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="font-serif text-xl font-medium text-[#252B28]">
                        Ashish Goud
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#858D88]">
                        Profile Photo Placeholder
                      </p>
                    </div>

                    <div className="w-full rounded-lg border border-dashed border-[#D6DDD8] bg-white/80 px-3 py-2 text-[11px] leading-snug text-[#525B56]">
                      Add photo to <code className="font-mono text-[#477A65]">public/images/</code> and set{' '}
                      <code className="font-mono text-[#252B28]">profileImageUrl</code>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between px-1 text-xs text-[#858D88]">
                <span className="font-medium text-[#252B28]">
                  AI/ML &amp; Full-Stack
                </span>
                <span className="font-mono text-[11px]">HYD, IN</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
