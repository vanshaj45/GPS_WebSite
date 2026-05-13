export default function SectionHeading({ eyebrow, title, subtitle, align = "left" }) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`mb-16 max-w-3xl ${alignment}`}>
      {eyebrow ? (
        <p className="mb-3 font-body text-xs font-light uppercase tracking-[0.25em] text-[#c9973a]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-serif text-[2.2rem] leading-tight text-[#1a2744] md:text-[2.8rem]">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 max-w-2xl font-body text-lg font-light leading-relaxed text-[#3d3530]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
