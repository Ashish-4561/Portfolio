import { Award, BadgeCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Certifications() {
  return (
    <section
      id="certifications"
      className="border-b border-[#E8ECE9] bg-white/45 pb-16 pt-4 sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Certifications & Achievements"
          title="Credentials & milestones."
          subtitle="Verified certifications and competitive selection highlights."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((item, idx) => {
            const isAchievement = item.tag === 'Achievement';
            return (
              <div
                key={item.id}
                className="editorial-card flex flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase ${
                        isAchievement
                          ? 'border border-[#C5A45B]/45 bg-[#FAF6EC] text-[#7E6325]'
                          : 'border border-[#477A65]/25 bg-[#EEF4F1] text-[#477A65]'
                      }`}
                    >
                      {isAchievement ? (
                        <Award className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                      )}
                      <span>{item.tag}</span>
                    </span>
                    <span className="font-mono text-xs text-[#858D88]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-medium leading-snug text-[#252B28]">
                    {item.title}
                  </h3>
                </div>

                <p className="mt-5 border-t border-[#E8ECE9] pt-3 font-mono text-[11px] text-[#858D88]">
                  {item.editableNote}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
