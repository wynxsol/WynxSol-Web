import { useEffect, useState, type RefObject } from "react";

export function useNearViewport(
  ref: RefObject<Element | null>,
  rootMargin = "500px 0px",
  once = true
): boolean {
  const [isNear, setIsNear] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return !("IntersectionObserver" in window);
  });

  useEffect(() => {
    if (once && isNear) return;
    const target = ref.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      setIsNear(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.some((entry) => entry.isIntersecting);
        if (once) {
          if (intersecting) {
            setIsNear(true);
            observer.disconnect();
          }
        } else {
          setIsNear(intersecting);
        }
      },
      { rootMargin }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [isNear, once, ref, rootMargin]);

  return isNear;
}
