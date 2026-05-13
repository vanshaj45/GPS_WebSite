import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import RevealSection from "../components/RevealSection";
import SectionHeading from "../components/SectionHeading";
import { branches } from "../data/branches";

const facilityIcon = {
  "Computer Lab": "💻",
  "Science Lab": "🧪",
  Library: "📚",
  "Sports Ground": "🏅",
  "Art Room": "🎨",
  "Smart Classrooms": "🖥️",
  Cafeteria: "🍽️",
  Transport: "🚌",
  "Music Room": "🎵",
  "Activity Hall": "🎭",
};

export default function BranchPage() {
  const { slug } = useParams();
  const branch = useMemo(() => branches.find((item) => item.slug === slug), [slug]);

  const [formState, setFormState] = useState({
    studentName: "",
    parentName: "",
    classApplying: "",
    branchPreference: slug || "",
    phone: "",
    email: "",
    message: "",
  });
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    setFormState((prev) => ({ ...prev, branchPreference: slug || "" }));
  }, [slug]);

  useEffect(() => {
    if (!showToast) {
      return undefined;
    }

    const timeout = setTimeout(() => setShowToast(false), 2500);
    return () => clearTimeout(timeout);
  }, [showToast]);

  if (!branch) {
    return (
      <section className="bg-[#f8f4ef] py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-display text-5xl font-extrabold text-[#1a2744]">Branch not found</h1>
          <p className="mt-3 font-body text-lg font-light text-[#3d3530]">Please return to the home page and choose a valid branch.</p>
          <Link to="/" className="gold-link mt-6 inline-block font-body text-sm font-medium uppercase tracking-[0.2em] text-[#c9973a]">
            Back to Home →
          </Link>
        </div>
      </section>
    );
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setShowToast(true);
    setFormState({
      studentName: "",
      parentName: "",
      classApplying: "",
      branchPreference: branch.slug,
      phone: "",
      email: "",
      message: "",
    });
  };

  return (
    <>
      <section className="grain-bg relative h-[70vh] min-h-[460px] overflow-hidden bg-[#1a2744]">
        <img
          src={branch.heroImage}
          alt={`${branch.name} hero`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-[#1a2744]/75" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-14 text-white sm:px-6 lg:px-8">
          <p className="font-body text-xs font-light uppercase tracking-[0.25em] text-[#c9973a]">Branch Campus</p>
          <h1 className="mt-2 font-display text-[clamp(3rem,6vw,5rem)] font-extrabold leading-[1.1] text-white">{branch.name}</h1>
          <p className="mt-4 font-body text-lg font-light text-white/85">{branch.location}</p>
          <p className="font-body text-sm font-light uppercase tracking-[0.16em] text-white/70">Principal: {branch.principal}</p>
        </div>
      </section>

      <section className="border-y border-[#e0d8d0] bg-[#f8f4ef] py-6">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 font-body text-xs font-light uppercase tracking-[0.15em] text-[#6b5f58] sm:px-6 md:grid-cols-2 lg:grid-cols-6 lg:px-8">
          <p><span className="font-medium text-[#1a2744]">Address:</span> {branch.address}</p>
          <p><span className="font-medium text-[#1a2744]">Phone:</span> {branch.phone}</p>
          <p><span className="font-medium text-[#1a2744]">Email:</span> {branch.email}</p>
          <p><span className="font-medium text-[#1a2744]">Board:</span> {branch.board}</p>
          <p><span className="font-medium text-[#1a2744]">Classes:</span> {branch.classes}</p>
          <p><span className="font-medium text-[#1a2744]">Medium:</span> {branch.medium}</p>
        </div>
      </section>

      <section className="bg-[#ffffff] py-16 md:py-24">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="About This Branch"
            title={
              <>
                A Campus Built for <em>Growth</em>
              </>
            }
            subtitle={branch.description}
          />
          <div className="grid gap-5 md:grid-cols-4">
            <div className="border border-[#e0d8d0] bg-[#f8f4ef] p-5">
              <p className="font-body text-xs font-light uppercase tracking-[0.18em] text-[#6b5f58]">Established</p>
              <p className="mt-1 font-display text-4xl text-[#1a2744]">{branch.established}</p>
            </div>
            <div className="border border-[#e0d8d0] bg-[#f8f4ef] p-5">
              <p className="font-body text-xs font-light uppercase tracking-[0.18em] text-[#6b5f58]">Students</p>
              <p className="mt-1 font-display text-4xl text-[#1a2744]">{branch.students}+</p>
            </div>
            <div className="border border-[#e0d8d0] bg-[#f8f4ef] p-5">
              <p className="font-body text-xs font-light uppercase tracking-[0.18em] text-[#6b5f58]">Board</p>
              <p className="mt-1 font-display text-4xl text-[#1a2744]">{branch.board}</p>
            </div>
            <div className="border border-[#e0d8d0] bg-[#f8f4ef] p-5">
              <p className="font-body text-xs font-light uppercase tracking-[0.18em] text-[#6b5f58]">Medium</p>
              <p className="mt-1 font-display text-4xl text-[#1a2744]">{branch.medium}</p>
            </div>
          </div>
        </RevealSection>
      </section>

      <section className="bg-[#f8f4ef] py-16 md:py-24">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Facilities"
            title="Infrastructure at This Branch"
            subtitle="Purpose-built spaces that support academics, creativity, and wellbeing."
          />
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {branch.facilities.map((facility, index) => (
              <div key={facility} className="relative border-l-2 border-[#c9973a] bg-[#ffffff] py-4 pl-6">
                <p className="absolute -top-2 left-2 font-display text-5xl text-[#e0d8d0]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="relative text-3xl" aria-hidden="true">
                  {facilityIcon[facility] || "⭐"}
                </p>
                <p className="relative mt-3 font-body text-sm font-medium uppercase tracking-[0.15em] text-[#1a2744]">{facility}</p>
              </div>
            ))}
          </div>
        </RevealSection>
      </section>

      <section className="bg-[#ffffff] py-16 md:py-24">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Photo Gallery"
            title="Campus Moments"
            subtitle="A quick look at classrooms, activities, and school events."
          />
          <div className="columns-1 gap-4 md:columns-2 lg:columns-3">
            {branch.galleryImages.map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`${branch.name} gallery ${index + 1}`}
                loading="lazy"
                className="mb-4 w-full border border-[#e0d8d0]"
              />
            ))}
          </div>
        </RevealSection>
      </section>

      <section className="bg-[#f8f4ef] py-16 md:py-24">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Academics"
            title="Academics at This Branch"
            subtitle="This campus follows the CBSE curriculum with progressive pedagogy and frequent formative assessment."
          />
          <div className="border border-[#e0d8d0] bg-[#ffffff] p-6 md:p-8">
            <p className="font-body text-lg font-light leading-relaxed text-[#3d3530]">
              <span className="font-medium text-[#1a2744]">Classes Offered:</span> {branch.classes}
            </p>
            <p className="mt-3 font-body text-lg font-light leading-relaxed text-[#3d3530]">
              <span className="font-medium text-[#1a2744]">Curriculum:</span> {branch.board} with regular lab work, project-based learning, and activity clubs.
            </p>
            <p className="mt-3 font-body text-lg font-light leading-relaxed text-[#3d3530]">
              <span className="font-medium text-[#1a2744]">Teaching Approach:</span> Blended methods, mentorship support, and data-informed progress tracking.
            </p>
          </div>
        </RevealSection>
      </section>

      <section className="bg-[#ffffff] py-16 md:py-24">
        <RevealSection className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[2fr_3fr] lg:px-8">
          <div>
            <SectionHeading
              eyebrow="Admission Enquiry"
              title="Start Your Child's Journey"
              subtitle="Fill this form and our branch team will connect with you shortly."
            />
            <ol className="space-y-3 font-body text-base font-light text-[#3d3530]">
              <li className="border-l-2 border-[#c9973a] py-2 pl-4">1. Enquiry</li>
              <li className="border-l-2 border-[#c9973a] py-2 pl-4">2. Application</li>
              <li className="border-l-2 border-[#c9973a] py-2 pl-4">3. Test</li>
              <li className="border-l-2 border-[#c9973a] py-2 pl-4">4. Admission</li>
            </ol>
          </div>

          <form onSubmit={handleSubmit} className="border border-[#e0d8d0] bg-[#f8f4ef] p-6 md:p-8">
            <div className="grid gap-4">
              <input
                name="studentName"
                value={formState.studentName}
                onChange={handleChange}
                required
                placeholder="Student Name"
                className="border border-[#e0d8d0] bg-white px-4 py-3 font-body text-sm outline-none focus:border-[#c9973a]"
              />
              <input
                name="parentName"
                value={formState.parentName}
                onChange={handleChange}
                required
                placeholder="Parent Name"
                className="border border-[#e0d8d0] bg-white px-4 py-3 font-body text-sm outline-none focus:border-[#c9973a]"
              />
              <input
                name="classApplying"
                value={formState.classApplying}
                onChange={handleChange}
                required
                placeholder="Class Applying For"
                className="border border-[#e0d8d0] bg-white px-4 py-3 font-body text-sm outline-none focus:border-[#c9973a]"
              />
              <select
                name="branchPreference"
                value={formState.branchPreference}
                onChange={handleChange}
                className="border border-[#e0d8d0] bg-white px-4 py-3 font-body text-sm outline-none focus:border-[#c9973a]"
              >
                {branches.map((item) => (
                  <option key={item.id} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
              <input
                name="phone"
                value={formState.phone}
                onChange={handleChange}
                required
                placeholder="Phone"
                className="border border-[#e0d8d0] bg-white px-4 py-3 font-body text-sm outline-none focus:border-[#c9973a]"
              />
              <input
                name="email"
                type="email"
                value={formState.email}
                onChange={handleChange}
                required
                placeholder="Email"
                className="border border-[#e0d8d0] bg-white px-4 py-3 font-body text-sm outline-none focus:border-[#c9973a]"
              />
              <textarea
                name="message"
                value={formState.message}
                onChange={handleChange}
                rows="4"
                placeholder="Message"
                className="border border-[#e0d8d0] bg-white px-4 py-3 font-body text-sm outline-none focus:border-[#c9973a]"
              />
              <button
                type="submit"
                className="border border-[#c9973a] bg-[#1a2744] px-4 py-3 font-body text-xs font-medium uppercase tracking-[0.2em] text-[#c9973a] transition-all duration-300 hover:bg-[#c9973a] hover:text-[#1a2744]"
              >
                Submit Enquiry
              </button>
            </div>
          </form>
        </RevealSection>
      </section>

      <section className="bg-[#f8f4ef] py-16 md:py-24">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Location"
            title="Visit This Branch"
            subtitle="Find directions and plan your campus visit."
          />
          <iframe
            title={`${branch.name} map`}
            src={branch.mapEmbedUrl}
            loading="lazy"
            className="h-80 w-full border border-[#e0d8d0]"
          />
        </RevealSection>
      </section>

      <section className="bg-[#ffffff] py-12 text-center">
        <Link to="/#branches" className="gold-link font-body text-sm font-medium uppercase tracking-[0.2em] text-[#c9973a]">
          Back to All Branches →
        </Link>
      </section>

      {showToast ? (
        <div className="fixed bottom-6 right-6 border border-[#c9973a] bg-[#1a2744] px-4 py-3 font-body text-sm font-light text-white shadow-lg">
          Thank you! We&apos;ll contact you shortly.
        </div>
      ) : null}
    </>
  );
}
