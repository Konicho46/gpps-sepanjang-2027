import { useEffect, useRef, useState } from "react";

export default function RevealOnScroll({
  as: Element = "div",
  children,
  className = "",
  delay = 0,
  style,
}) {
  const elementRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setRevealed(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Element
      ref={elementRef}
      className={`${revealed ? "animate-slide-in-up" : ""} ${className}`}
      style={revealed ? { ...style, animationDelay: `${delay}ms` } : style}
    >
      {children}
    </Element>
  );
}
