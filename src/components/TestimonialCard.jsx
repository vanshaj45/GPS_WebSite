export default function TestimonialCard({ testimonial }) {
  return (
    <article className="border border-[#e0d8d0] bg-[#ffffff] p-8 md:p-10">
      <p className="font-body text-xl font-light leading-relaxed text-[#3d3530]">"{testimonial.quote}"</p>
      <div className="mt-6 border-t border-[#e0d8d0] pt-4">
        <p className="font-display text-2xl text-[#1a2744]">{testimonial.name}</p>
        <p className="font-body text-sm font-light uppercase tracking-[0.16em] text-[#6b5f58]">
          {testimonial.childClass} | {testimonial.branch}
        </p>
      </div>
    </article>
  );
}
