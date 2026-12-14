import { useState } from 'react';
import { FileDown, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE_DATA } from '../data/portfolio';
import type { SectionId } from '../types/portfolio';
import { isConfiguredValue, resolveAssetPath } from '../utils/links';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (sectionId: SectionId) => void;
  onPlaceholderNotice: (label: string) => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  onPlaceholderNotice,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const hasResume = isConfiguredValue(PROFILE_DATA.links.resumeUrl);
  const resolvedResumeUrl = resolveAssetPath(PROFILE_DATA.links.resumeUrl);

  const handleLinkClick = (sectionId: SectionId) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  const normalizedActive =
    activeSection === 'certifications' ? 'experience' : activeSection;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8ECE9] bg-[#F7F8F6]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group inline-flex items-center gap-2.5 text-[#252B28] transition-colors hover:text-[#477A65]"
          aria-label="Ashish Goud — Back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E8ECE9] bg-white font-serif text-sm font-semibold text-[#252B28] shadow-2xs transition-colors group-hover:border-[#477A65]/40">
            {PROFILE_DATA.monogram}
          </span>
          <span className="text-sm font-semibold tracking-[0.12em] uppercase">
            {PROFILE_DATA.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = normalizedActive === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#477A65]'
                    : 'text-[#525B56] hover:bg-white/70 hover:text-[#252B28]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-[#477A65]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {hasResume ? (
            <a
              href={resolvedResumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="hidden items-center gap-1.5 rounded-lg bg-[#477A65] px-3.5 py-2 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#386352] sm:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onPlaceholderNotice('Resume PDF')}
              className="hidden items-center gap-1.5 rounded-lg border border-[#477A65]/30 bg-white px-3.5 py-2 text-xs font-semibold tracking-wide text-[#477A65] transition-colors hover:border-[#477A65] hover:bg-[#EEF4F1] sm:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8ECE9] bg-white text-[#252B28] transition-colors hover:bg-[#EEF4F1] md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#E8ECE9] bg-white px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = normalizedActive === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EEF4F1] text-[#477A65]'
                      : 'text-[#252B28] hover:bg-[#F7F8F6]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#477A65]" />
                  )}
                </a>
              );
            })}
            <div className="mt-2 border-t border-[#E8ECE9] pt-3">
              {hasResume ? (
                <a
                  href={resolvedResumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#477A65] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#386352]"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onPlaceholderNotice('Resume PDF');
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#477A65]/30 bg-[#EEF4F1]/60 px-4 py-2.5 text-sm font-semibold text-[#477A65]"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
