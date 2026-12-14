import { NAV_ITEMS, PROFILE_DATA } from '../data/portfolio';
import type { SectionId } from '../types/portfolio';
import { isConfiguredValue } from '../utils/links';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface FooterProps {
  onNavigate: (sectionId: SectionId) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onNavigate }: FooterProps) {
  const { githubUrl, linkedinUrl } = PROFILE_DATA.links;
  const hasGithub = isConfiguredValue(githubUrl);
  const hasLinkedin = isConfiguredValue(linkedinUrl);

  return (
    <footer className="border-t border-[#E8ECE9] bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.12em] text-[#252B28] uppercase">
              {PROFILE_DATA.name}
            </p>
            <p className="mt-1 text-xs text-[#858D88]">
              {PROFILE_DATA.location} &middot; Built with React, TypeScript &amp; Tailwind CSS
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="text-xs font-medium text-[#525B56] transition-colors hover:text-[#477A65]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social Links & Copyright */}
          <div className="flex flex-wrap items-center gap-3">
            {hasGithub && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ashish Goud on GitHub (opens in a new tab)"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8ECE9] bg-[#F7F8F6] px-2.5 py-1.5 text-xs font-medium text-[#252B28] transition-colors hover:border-[#477A65]/50 hover:bg-[#EEF4F1] hover:text-[#477A65]"
              >
                <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
            {hasLinkedin && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ashish Goud on LinkedIn (opens in a new tab)"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8ECE9] bg-[#F7F8F6] px-2.5 py-1.5 text-xs font-medium text-[#252B28] transition-colors hover:border-[#477A65]/50 hover:bg-[#EEF4F1] hover:text-[#477A65]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-[#E8ECE9] pt-5 text-xs text-[#858D88] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Open to AI/ML &amp; Full-Stack Software Engineering opportunities.
          </p>
          <p className="font-mono text-xs">
            &copy; {CURRENT_YEAR} M. Ashish Goud
          </p>
        </div>
      </div>
    </footer>
  );
}
