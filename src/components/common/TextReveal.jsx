import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function TextReveal({
  as: Element = "span",
  children,
  className = "",
  delay = 0,
  stagger = 0.09,
  duration = 0.75,
}) {
  const textRef = useRef(null);
  const text = typeof children === "string" ? children : String(children ?? "");
  const words = text.trim().split(/\s+/).filter(Boolean);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(element.querySelectorAll("[data-reveal-word-inner]"), {
        yPercent: 0,
        opacity: 1,
      });
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        element.querySelectorAll("[data-reveal-word-inner]"),
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration,
          stagger,
          delay,
          ease: "power3.out",
        }
      );
    }, element);

    return () => context.revert();
  }, [text, delay, stagger, duration]);

  return (
    <Element ref={textRef} className={className} aria-label={text}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom"
          style={{ paddingBottom: "0.08em" }}
        >
          <span
            data-reveal-word-inner
            className="inline-block"
            style={{ marginRight: index === words.length - 1 ? 0 : "0.24em" }}
          >
            {word}
          </span>
        </span>
      ))}
    </Element>
  );
}
