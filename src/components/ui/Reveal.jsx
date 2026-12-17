import { useEffect, useRef, useState } from "react";

export default function Reveal({
  as = "div",
  children,
  className = "",
  delay = 0,
  direction = "auto",
}) {
  const ref = useRef(null);
  const [motionDisabled] = useState(() => {
    if (typeof window === "undefined") return true;
    return (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    );
  });
  const [isVisible, setIsVisible] = useState(motionDisabled);
  const [hiddenDirection, setHiddenDirection] = useState(
    direction === "down" ? "down" : "up",
  );

  useEffect(() => {
    const element = ref.current;
    if (!element || motionDisabled) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
          } else {
            if (direction === "auto") {
              setHiddenDirection(
                entry.boundingClientRect.top < 0 ? "down" : "up",
              );
            } else {
              setHiddenDirection(direction);
            }
            setIsVisible(false);
          }
        }
      },
      { threshold: 0.06 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [direction, motionDisabled]);

  const Component = as;
  const hiddenClass =
    hiddenDirection === "down" ? "reveal-hidden-down" : "reveal-hidden-up";

  return (
    <Component
      className={`reveal-base ${
        isVisible ? "reveal-visible" : hiddenClass
      } ${className}`}
      ref={ref}
      style={isVisible && delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Component>
  );
}
