interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-balance ${
          light ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg leading-relaxed max-w-[65ch] ${
            centered ? "mx-auto" : ""
          } ${light ? "text-white/80" : "text-muted"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
