import { Compass } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function About() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Engineering practical intelligence & reliable software."
          subtitle="Combining foundational Computer Science with AI/ML systems and full-stack product craft."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative */}
          <div className="space-y-5 lg:col-span-7">
            {PROFILE_DATA.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={`leading-relaxed ${
                  idx === 0
                    ? 'font-serif text-xl leading-relaxed text-[#252B28] sm:text-2xl'
                    : 'text-base text-[#4E5752]'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Core Interests Card */}
          <div className="lg:col-span-5">
            <div className="editorial-card rounded-xl p-6 sm:p-7">
              <div className="mb-5 flex items-center justify-between border-b border-[#E8ECE9] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF4F1] text-[#477A65]">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold tracking-wide text-[#252B28] uppercase">
                    Areas of Interest
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#858D88]">
                  {PROFILE_DATA.interests.length} domains
                </span>
              </div>

              <ul className="flex flex-wrap gap-2.5">
                {PROFILE_DATA.interests.map((interest) => (
                  <li
                    key={interest}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E8ECE9] bg-[#F7F8F6] px-3.5 py-2 text-sm font-medium text-[#252B28] transition-colors hover:border-[#477A65]/40 hover:bg-[#EEF4F1]/60"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#C5A45B]"
                      aria-hidden="true"
                    />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-lg border border-[#E8ECE9] bg-[#F7F8F6]/70 p-4">
                <p className="text-xs leading-relaxed text-[#525B56]">
                  Focused on bridging <span className="font-semibold text-[#252B28]">AI/ML research</span> with{' '}
                  <span className="font-semibold text-[#252B28]">production-ready software</span>—from local LLM workflows and RAG systems to full-stack web and mobile applications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
