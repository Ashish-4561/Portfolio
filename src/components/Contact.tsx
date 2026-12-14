import {
  ArrowUpRight,
  FileDown,
  Mail,
  MapPin,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import type { ReactNode } from 'react';
import { PROFILE_DATA } from '../data/portfolio';
import {
  formatDisplayUrl,
  getMailtoHref,
  isConfiguredValue,
  resolveAssetPath,
} from '../utils/links';
import { SectionHeader } from './SectionHeader';

interface ContactCardItem {
  id: string;
  label: string;
  value?: string;
  href?: string;
  placeholderText: string;
  icon: ReactNode;
  isExternal?: boolean;
  isDownload?: boolean;
}

interface ContactProps {
  onPlaceholderNotice: (label: string) => void;
}

export function Contact({ onPlaceholderNotice }: ContactProps) {
  const { links, contactMessage, location } = PROFILE_DATA;

  const items: ContactCardItem[] = [
    {
      id: 'email',
      label: 'Email',
      value: isConfiguredValue(links.email) ? links.email : undefined,
      href: getMailtoHref(links.email),
      placeholderText: 'Add email address in src/data/portfolio.ts',
      icon: <Mail className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: isConfiguredValue(links.githubUrl)
        ? formatDisplayUrl(links.githubUrl)
        : undefined,
      href: isConfiguredValue(links.githubUrl) ? links.githubUrl : undefined,
      placeholderText: 'Add GitHub URL in src/data/portfolio.ts',
      icon: <GitHubIcon className="h-4 w-4" aria-hidden="true" />,
      isExternal: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: isConfiguredValue(links.linkedinUrl)
        ? formatDisplayUrl(links.linkedinUrl)
        : undefined,
      href: isConfiguredValue(links.linkedinUrl)
        ? links.linkedinUrl
        : undefined,
      placeholderText: 'Add LinkedIn URL in src/data/portfolio.ts',
      icon: <LinkedInIcon className="h-4 w-4" aria-hidden="true" />,
      isExternal: true,
    },
    {
      id: 'resume',
      label: 'Resume PDF',
      value: isConfiguredValue(links.resumeUrl)
        ? 'Download Resume (PDF)'
        : undefined,
      href: isConfiguredValue(links.resumeUrl)
        ? resolveAssetPath(links.resumeUrl)
        : undefined,
      placeholderText: 'Add PDF path in src/data/portfolio.ts',
      icon: <FileDown className="h-4 w-4" aria-hidden="true" />,
      isExternal: true,
      isDownload: true,
    },
  ];

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Contact"
          title="Let's connect."
          subtitle="Direct channels for recruiters, hiring teams, and technical collaborations."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Message Card */}
          <div className="lg:col-span-5">
            <div className="editorial-card flex h-full flex-col justify-between rounded-xl p-6 sm:p-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#477A65]/25 bg-[#EEF4F1] px-3 py-1 text-xs font-semibold text-[#477A65]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#477A65]"
                    aria-hidden="true"
                  />
                  <span>Recruiting Status</span>
                </span>

                <p className="mt-5 font-serif text-2xl leading-snug font-medium text-[#252B28]">
                  {contactMessage}
                </p>
              </div>

              <div className="mt-8 border-t border-[#E8ECE9] pt-5">
                <div className="flex items-center gap-2 text-sm text-[#4E5752]">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[#C5A45B]"
                    aria-hidden="true"
                  />
                  <span>{location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Placeholders / Active Links Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {items.map((item) => {
              if (item.href && item.value) {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.isExternal ? '_blank' : undefined}
                    rel={item.isExternal ? 'noopener noreferrer' : undefined}
                    download={item.isDownload || undefined}
                    className="editorial-card editorial-card-interactive group flex flex-col justify-between rounded-xl p-5 sm:p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EEF4F1] text-[#477A65]">
                        {item.icon}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#858D88] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#477A65]"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-5">
                      <p className="text-xs font-semibold tracking-wider text-[#858D88] uppercase">
                        {item.label}
                      </p>
                      <p className="mt-1 truncate text-sm font-semibold text-[#252B28] group-hover:text-[#477A65]">
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onPlaceholderNotice(item.label)}
                  className="editorial-card group flex flex-col justify-between rounded-xl p-5 text-left transition-colors hover:border-[#C5A45B]/60 sm:p-6"
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F7F8F6] text-[#858D88] transition-colors group-hover:bg-[#FAF6EC] group-hover:text-[#7E6325]">
                      {item.icon}
                    </span>
                    <span className="rounded border border-dashed border-[#D6DDD8] bg-[#F7F8F6] px-2 py-0.5 font-mono text-[10px] font-medium text-[#858D88]">
                      Placeholder
                    </span>
                  </div>
                  <div className="mt-5">
                    <p className="text-xs font-semibold tracking-wider text-[#858D88] uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#525B56]">
                      {item.placeholderText}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
