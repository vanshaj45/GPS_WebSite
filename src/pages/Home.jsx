import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AboutSection from "../components/AboutSection";
import BranchCard from "../components/BranchCard";
import HeroBanner from "../components/HeroBanner";
import RevealSection from "../components/RevealSection";
import SectionHeading from "../components/SectionHeading";
import StatsBanner from "../components/StatsBanner";
import TestimonialCard from "../components/TestimonialCard";
import { branches } from "../data/branches";
import { newsItems } from "../data/news";

const valueItems = [
  { icon: "🎯", title: "Discipline" },
  { icon: "🏆", title: "Excellence" },
  { icon: "💡", title: "Innovation" },
  { icon: "🤝", title: "Integrity" },
];

const facilityItems = [
  "Computer Lab",
  "Science Lab",
  "Library",
  "Sports Ground",
  "Art Room",
  "Smart Classrooms",
  "Cafeteria",
  "Transport",
  "Music Room",
  "Activity Hall",
];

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

const academics = [
  {
    key: "primary",
    label: "Primary (I-V)",
    subjects: "English, Mathematics, EVS, Hindi, Computer Basics, Art",
    approach:
      "Activity-based learning with storytelling, foundational literacy, and joyful classroom engagement.",
    highlights: "Foundational skill labs, reading circles, and class presentations.",
  },
  {
    key: "middle",
    label: "Middle (VI-VIII)",
    subjects: "Science, Mathematics, Social Science, English, Hindi, Computer Science",
    approach:
      "Concept-driven learning with project work, periodic assessments, and collaborative inquiry.",
    highlights: "STEM clubs, Olympiad training, and guided practical exploration.",
  },
  {
    key: "secondary",
    label: "Secondary (IX-X)",
    subjects: "Mathematics, Science, Social Science, English, Hindi, Information Technology",
    approach:
      "Exam-focused strategy with weekly test analysis, mentoring, and subject clinics.",
    highlights: "Board readiness modules, revision marathons, and career orientation.",
  },
  {
    key: "senior",
    label: "Senior Secondary (XI-XII)",
    subjects: "Science, Commerce, Humanities streams with electives",
    approach:
      "Depth-oriented instruction with labs, stream-specific coaching, and college preparation guidance.",
    highlights: "Entrance exam support, research projects, and leadership opportunities.",
  },
];

const achievements = [
  {
    title: "Aarav Gupta",
    detail: "CBSE Class XII Topper - 98.4%",
    year: "2026",
    branch: "Branch 2",
  },
  {
    title: "U-17 Football Team",
    detail: "State Championship Winners",
    year: "2025",
    branch: "Branch 4",
  },
  {
    title: "National Science Fair",
    detail: "Gold Medal in Robotics Innovation",
    year: "2025",
    branch: "Branch 1",
  },
  {
    title: "Debate League",
    detail: "Inter-School Grand Finale Champions",
    year: "2024",
    branch: "Branch 3",
  },
];

const testimonials = [
  {
    id: 1,
    quote:
      "The teachers are deeply invested in every child. My daughter has gained confidence and curiosity.",
    name: "Mrs. Anjali Verma",
    childClass: "Parent, Class VII",
    branch: "Branch 1",
  },
  {
    id: 2,
    quote:
      "Great academics and equally strong sports culture. The school strikes the right balance.",
    name: "Mr. Sameer Khan",
    childClass: "Parent, Class X",
    branch: "Branch 4",
  },
  {
    id: 3,
    quote:
      "As an alumnus, I still value the mentorship I received here. It shaped my career path.",
    name: "Ritika Sharma",
    childClass: "Alumni, Batch 2020",
    branch: "Branch 2",
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState(academics[0].key);
  const [slideIndex, setSlideIndex] = useState(0);
  const [formState, setFormState] = useState({
    studentName: "",
    parentName: "",
    classApplying: "",
    branchPreference: branches[0].slug,
    phone: "",
    email: "",
    message: "",
  });
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % testimonials.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!showToast) {
      return undefined;
    }

    const timeout = setTimeout(() => setShowToast(false), 2500);
    return () => clearTimeout(timeout);
  }, [showToast]);

  const selectedAcademic = academics.find((item) => item.key === activeTab);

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
      branchPreference: branches[0].slug,
      phone: "",
      email: "",
      message: "",
    });
  };

  return (
    <>
      <HeroBanner branches={branches} />
      <StatsBanner />

      <div id="about">
        <AboutSection />
      </div>

      <section id="branches" className="bg-[#ffffff] py-16 md:py-24">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Branches"
            title={
              <>
                Find a Branch <em>Near You</em>
              </>
            }
            subtitle="Explore our campuses and discover the environment that best supports your child."
          />
          <div className="space-y-8">
            {branches.map((branch, index) => (
              <BranchCard key={branch.id} branch={branch} index={index} />
            ))}
          </div>
        </RevealSection>
      </section>

      <section id="academics" className="bg-[#f8f4ef] py-16 md:py-24">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Academics"
            title="Structured Learning Across Every Stage"
            subtitle="A progressive curriculum from foundational learning to board and career readiness."
          />
          <div className="border border-[#e0d8d0] bg-[#ffffff] p-6 md:p-8">
            <div className="mb-6 flex flex-wrap gap-3 border-b border-[#e0d8d0] pb-6">
              {academics.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  className={`border px-4 py-2 font-body text-xs font-medium uppercase tracking-[0.2em] transition ${
                    activeTab === item.key
                      ? "border-[#c9973a] bg-[#1a2744] text-[#c9973a]"
                      : "border-[#e0d8d0] bg-[#ffffff] text-[#6b5f58] hover:border-[#c9973a] hover:text-[#1a2744]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="space-y-4 font-body text-lg font-light leading-relaxed text-[#3d3530]">
              <p>
                <span className="font-medium text-[#1a2744]">Subjects:</span>{" "}
                {selectedAcademic.subjects}
              </p>
              <p>
                <span className="font-medium text-[#1a2744]">Approach:</span>{" "}
                {selectedAcademic.approach}
              </p>
              <p>
                <span className="font-medium text-[#1a2744]">Highlights:</span>{" "}
                {selectedAcademic.highlights}
              </p>
            </div>
          </div>
        </RevealSection>
      </section>

      <section className="bg-[#ffffff] py-16 md:py-24">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Facilities"
            title="Spaces That Inspire Exploration"
            subtitle="Modern infrastructure designed for academic and personal growth."
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {facilityItems.map((facility, index) => (
              <div key={facility} className="relative border-l-2 border-[#c9973a] py-4 pl-6">
                <p className="absolute -top-2 left-3 font-display text-6xl text-[#e0d8d0]">{String(index + 1).padStart(2, "0")}</p>
                <p className="relative text-2xl" aria-hidden="true">
                  {facilityIcon[facility] || "⭐"}
                </p>
                <p className="relative mt-2 font-body text-sm font-medium uppercase tracking-[0.15em] text-[#1a2744]">{facility}</p>
              </div>
            ))}
          </div>
        </RevealSection>
      </section>

      <section className="bg-[#f8f4ef] py-16 md:py-24">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Achievements"
            title="Results That Reflect Our Standards"
            subtitle="Celebrating academics, sports, and co-curricular excellence across all branches."
          />
          <div className="flex gap-5 overflow-x-auto pb-2">
            {achievements.map((item) => (
              <article
                key={`${item.title}-${item.year}`}
                className="min-w-[280px] border border-[#e0d8d0] bg-[#ffffff] p-6"
              >
                <h3 className="font-display text-2xl text-[#1a2744]">{item.title}</h3>
                <p className="mt-3 font-body text-base font-light text-[#3d3530]">{item.detail}</p>
                <p className="mt-4 font-body text-xs uppercase tracking-[0.2em] text-[#c9973a]">
                  {item.year} | {item.branch}
                </p>
              </article>
            ))}
          </div>
        </RevealSection>
      </section>

      <section className="bg-[#ffffff] py-16 md:py-24">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="News & Events"
            title="Latest Updates"
            subtitle="Stay informed about important notices, achievements, and upcoming events."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {newsItems.map((item) => (
              <article key={item.id} className="border-l-2 border-[#c9973a] bg-[#f8f4ef] p-6">
                <span className="inline-flex font-body text-xs font-medium uppercase tracking-[0.2em] text-[#8b3a2a]">
                  {item.category}
                </span>
                <h3 className="mt-4 font-display text-2xl text-[#1a2744]">{item.headline}</h3>
                <p className="mt-2 font-body text-xs font-light uppercase tracking-[0.18em] text-[#6b5f58]">{item.date}</p>
                <p className="mt-3 font-body text-base font-light text-[#3d3530]">{item.summary}</p>
                <a href="#" className="gold-link mt-5 inline-block font-body text-sm font-medium uppercase tracking-[0.2em] text-[#c9973a]">
                  Read more →
                </a>
              </article>
            ))}
          </div>
        </RevealSection>
      </section>

      <section className="bg-[#f8f4ef] py-16 md:py-24">
        <RevealSection className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Testimonials"
            title="What Families Say"
            subtitle="Voices from our parent and alumni community."
            align="center"
          />

          <div className="transition duration-500">
            <TestimonialCard testimonial={testimonials[slideIndex]} />
          </div>

          <div className="mt-6 flex justify-center gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSlideIndex(index)}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  slideIndex === index ? "bg-[#1a2744]" : "bg-[#cdbfb2]"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </RevealSection>
      </section>

      <section id="admissions" className="bg-[#ffffff] py-16 md:py-24">
        <RevealSection className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[2fr_3fr] lg:px-8">
          <div>
            <SectionHeading
              eyebrow="Admissions"
              title="Join Gayatri Public School"
              subtitle="A simple and transparent admissions process for every family."
            />
            <ol className="space-y-4 font-body text-base font-light text-[#3d3530]">
              <li className="border-l-2 border-[#c9973a] py-2 pl-4">
                <span className="font-medium text-[#1a2744]">1. Enquiry</span> - Submit
                basic details and preferred branch.
              </li>
              <li className="border-l-2 border-[#c9973a] py-2 pl-4">
                <span className="font-medium text-[#1a2744]">2. Application</span> - Fill
                the form and upload required documents.
              </li>
              <li className="border-l-2 border-[#c9973a] py-2 pl-4">
                <span className="font-medium text-[#1a2744]">3. Test</span> - Student
                interaction or assessment as applicable.
              </li>
              <li className="border-l-2 border-[#c9973a] py-2 pl-4">
                <span className="font-medium text-[#1a2744]">4. Admission</span> - Confirm
                seat and complete enrollment formalities.
              </li>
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
                {branches.map((branch) => (
                  <option key={branch.id} value={branch.slug}>
                    {branch.name}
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

        {showToast ? (
          <div className="fixed bottom-6 right-6 border border-[#c9973a] bg-[#1a2744] px-4 py-3 font-body text-sm font-light text-white shadow-lg">
            Thank you! We&apos;ll contact you shortly.
          </div>
        ) : null}
      </section>

      <section className="bg-[#f8f4ef] py-12 text-center">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-body text-base font-light text-[#6b5f58]">
            Have questions? Visit our contact section below for branch-wise details and
            directions.
          </p>
          <Link to="/#contact" className="gold-link mt-4 inline-block font-body text-sm font-medium uppercase tracking-[0.2em] text-[#c9973a]">
            Go to Contact →
          </Link>
        </RevealSection>
      </section>
    </>
  );
}
