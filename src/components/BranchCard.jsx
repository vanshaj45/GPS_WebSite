import { Link } from "react-router-dom";

export default function BranchCard({ branch, index = 0 }) {
  return (
    <article className={`overflow-hidden border border-[#e0d8d0] bg-[#ffffff] md:flex ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
      <div className="overflow-hidden md:w-2/5">
        <img
          src={branch.heroImage}
          alt={`${branch.name} campus`}
          loading="lazy"
          className="h-72 w-full object-cover transition-transform duration-700 ease-out hover:scale-105 md:h-full"
        />
      </div>

      <div className="md:w-3/5 bg-[#ffffff] p-10 md:p-16">
        <p className="font-body text-xs font-light uppercase tracking-[0.25em] text-[#c9973a]">
          {branch.location}
        </p>
        <h3 className="mt-2 font-display text-3xl text-[#1a2744]">{branch.name}</h3>
        <p className="mt-4 font-body text-lg font-light leading-relaxed text-[#3d3530]">
          Classes offered: {branch.classes}
        </p>
        <Link
          to={`/branch/${branch.slug}`}
          className="gold-link mt-8 inline-flex items-center font-body text-sm font-medium uppercase tracking-[0.2em] text-[#c9973a] transition-all duration-300 hover:tracking-[0.3em]"
        >
          Visit Branch
          <span aria-hidden="true" className="ml-1">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}
