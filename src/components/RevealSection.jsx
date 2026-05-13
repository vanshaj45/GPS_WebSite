import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

export default function RevealSection({ className = "", children }) {
  const ref = useRevealOnScroll();

  return (
    <div ref={ref} className={`reveal ${className}`.trim()}>
      {children}
    </div>
  );
}
