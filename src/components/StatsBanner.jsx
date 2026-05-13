import { useEffect, useState } from "react";

const stats = [
  { label: "Branches", value: 4, suffix: "+" },
  { label: "Students", value: 5000, suffix: "+" },
  { label: "Teachers", value: 200, suffix: "+" },
  { label: "Years of Excellence", value: 20, suffix: "+" },
];

export default function StatsBanner() {
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const interval = setInterval(() => {
      setCounts((prev) =>
        prev.map((count, index) => {
          const target = stats[index].value;
          const step = Math.max(1, Math.ceil(target / 40));
          return count + step >= target ? target : count + step;
        }),
      );
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="border-y border-[#e0d8d0] bg-[#f8f4ef] py-14 md:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 text-center sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat, index) => (
          <div key={stat.label} className="lg:border-r lg:border-[#e0d8d0] lg:last:border-r-0">
            <p className="font-display text-[3.7rem] font-bold leading-none text-[#1a2744] md:text-[6rem]">
              {counts[index]}
              {stat.suffix}
            </p>
            <p className="mt-3 font-body text-xs font-light uppercase tracking-[0.2em] text-[#6b5f58]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
