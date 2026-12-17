"use client";

import { RefObject, useEffect, useRef, useState } from "react";

interface UseInViewOptions {
  /** Контейнер прокрутки (если не задан — используется viewport) */
  rootRef?: RefObject<Element | null>;
  /** Отступ предзагрузки относительно области видимости */
  rootMargin?: string;
  threshold?: number;
  /** После первого появления элемент остаётся активным */
  triggerOnce?: boolean;
}

export function useInView<T extends Element = HTMLDivElement>({
  rootRef,
  rootMargin = "120px 0px",
  threshold = 0.01,
  triggerOnce = true,
}: UseInViewOptions = {}) {
  const targetRef = useRef<T | null>(null);
  const [isInView, setIsInView] = useState(false);

  const rootElement = rootRef?.current ?? null;

  useEffect(() => {
    const node = targetRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const rafId = requestAnimationFrame(() => setIsInView(true));
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setIsInView(true);
          if (triggerOnce) {
            observer.unobserve(entry.target);
          }
        } else if (!triggerOnce) {
          setIsInView(false);
        }
      },
      {
        root: rootElement,
        rootMargin,
        threshold,
      },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [rootElement, rootMargin, threshold, triggerOnce]);

  return { ref: targetRef, isInView };
}
