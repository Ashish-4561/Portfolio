import { Image as ImageIcon } from 'lucide-react';
import { isConfiguredValue, resolveAssetPath } from '../utils/links';

interface ProjectMediaProps {
  index: string;
  name: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
  placeholderHint: string;
  aspectClass?: string;
}

/**
 * Shared project preview image / architectural placeholder used across
 * both project cards and the detailed project view.
 */
export function ProjectMedia({
  index,
  name,
  category,
  imageUrl,
  imageAlt,
  placeholderHint,
  aspectClass = 'aspect-[16/10]',
}: ProjectMediaProps) {
  if (isConfiguredValue(imageUrl)) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-lg border border-[#E8ECE9] bg-[#F7F8F6] ${aspectClass}`}
      >
        <img
          src={resolveAssetPath(imageUrl)}
          alt={imageAlt}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-lg border border-[#E8ECE9] bg-[#F7F8F6] p-4 sm:p-5 ${aspectClass}`}
    >
      {/* Subtle schematic top bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#D8DFDA]" />
          <span className="h-2 w-2 rounded-full bg-[#D8DFDA]" />
          <span className="h-2 w-2 rounded-full bg-[#D8DFDA]" />
        </div>
        <span className="font-mono text-[11px] font-medium text-[#858D88]">
          PROJECT {index}
        </span>
      </div>

      {/* Center placeholder callout */}
      <div className="my-auto flex flex-col items-center justify-center py-3 text-center">
        <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8ECE9] bg-white text-[#477A65] shadow-2xs">
          <ImageIcon className="h-4 w-4" aria-hidden="true" />
        </div>
        <p className="text-xs font-semibold text-[#252B28]">{name}</p>
        <p className="mt-0.5 text-[11px] text-[#858D88]">{category}</p>
      </div>

      {/* Replaceable asset hint */}
      <div className="rounded border border-dashed border-[#D6DDD8] bg-white/85 px-2.5 py-1.5 text-center text-[11px] text-[#525B56]">
        {placeholderHint}
      </div>
    </div>
  );
}
