import { EditorialReveal } from './MotionPrimitives';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  as = 'h2',
}: SectionHeaderProps) {
  const HeadingTag = as;

  return (
    <EditorialReveal
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <p className="text-xs font-bold tracking-[0.2em] text-[#C81E2B] uppercase">{eyebrow}</p>
      <HeadingTag className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#111317] uppercase sm:text-4xl lg:text-5xl">
        {title}
      </HeadingTag>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#555B68]">{description}</p>
      )}
    </EditorialReveal>
  );
}
