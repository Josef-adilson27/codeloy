// components/ui/TabSlider.tsx
'use client';

import {
  useRef,
  useState,
  useCallback,
  useEffect,
  Children,
  isValidElement,
  cloneElement,
} from 'react';

interface TabSliderProps {
  children: React.ReactNode;
  className?: string;
  gap?: number;
  visibleCount?: number; // Базовое значение (будет переопределяться)
}

export const TabSlider = ({
  children,
  className = '',
  gap = 8,
  visibleCount = 3,
}: TabSliderProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const snapInProgressRef = useRef(false);
  
  // 👇 Определяем актуальное количество видимых элементов в зависимости от ширины экрана
  const [actualVisibleCount, setActualVisibleCount] = useState(visibleCount);

  useEffect(() => {
    const updateVisibleCount = () => {
      const width = window.innerWidth;
   if (width < 640) {
        // Планшеты
        setActualVisibleCount(3);
      } else {
        // Десктопы
        setActualVisibleCount(5);
      }
    };

    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount);
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  const snapToElement = useCallback((element: HTMLElement) => {
    const container = containerRef.current;
    if (!container) return;

    snapInProgressRef.current = true;
    const scrollOffset =
      element.offsetLeft -
      container.offsetLeft -
      container.clientWidth / 2 +
      element.clientWidth / 2;

    container.scrollTo({ left: scrollOffset, behavior: 'smooth' });

    window.setTimeout(() => {
      snapInProgressRef.current = false;
    }, 400);
  }, []);

  const snapToNearest = useCallback(() => {
    const container = containerRef.current;
    if (!container || snapInProgressRef.current) return;

    const childrenArray = Array.from(container.children) as HTMLElement[];
    if (childrenArray.length === 0) return;

    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.left + containerRect.width / 2;

    let closestElement: HTMLElement | null = null;
    let closestDistance = Infinity;

    for (const child of childrenArray) {
      const childRect = child.getBoundingClientRect();
      const childCenter = childRect.left + childRect.width / 2;
      const distance = Math.abs(containerCenter - childCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestElement = child;
      }
    }

    if (closestElement) snapToElement(closestElement);
  }, [snapToElement]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let timeoutId: ReturnType<typeof setTimeout>;

    const handleScroll = () => {
      if (isDraggingRef.current) return;
      clearTimeout(timeoutId);
      timeoutId = setTimeout(snapToNearest, 150);
    };

    container.addEventListener('scroll', handleScroll);
    return () => {
      container.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, [snapToNearest]);

  useEffect(() => {
    const id = window.setTimeout(snapToNearest, 100);
    window.addEventListener('resize', snapToNearest);
    return () => {
      clearTimeout(id);
      window.removeEventListener('resize', snapToNearest);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    const container = containerRef.current;
    if (!container) return;

    isDraggingRef.current = true;
    setStartX(e.pageX - container.offsetLeft);
    setScrollLeft(container.scrollLeft);
    container.style.cursor = 'grabbing';
    container.style.scrollBehavior = 'auto';
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    e.preventDefault();

    const container = containerRef.current;
    if (!container) return;

    const x = e.pageX - container.offsetLeft;
    const walk = (x - startX) * 1.5;
    container.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    const container = containerRef.current;
    if (container) {
      container.style.cursor = 'grab';
      container.style.scrollBehavior = 'smooth';
      snapToNearest();
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    const container = containerRef.current;
    if (!container) return;

    e.preventDefault();

    const childrenArray = Array.from(container.children) as HTMLElement[];
    if (childrenArray.length === 0) return;

    const direction = e.deltaY > 0 ? 1 : -1;
    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.left + containerRect.width / 2;

    let currentIndex = 0;
    let smallestDistance = Infinity;
    childrenArray.forEach((child, i) => {
      const childRect = child.getBoundingClientRect();
      const childCenter = childRect.left + childRect.width / 2;
      const distance = Math.abs(containerCenter - childCenter);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        currentIndex = i;
      }
    });

    const targetIndex = Math.max(
      0,
      Math.min(childrenArray.length - 1, currentIndex + direction),
    );

    snapToElement(childrenArray[targetIndex]);
  };

  // 👇 Используем actualVisibleCount вместо visibleCount
  const itemBasis = `calc((100% - ${gap * (actualVisibleCount - 1)}px) / ${actualVisibleCount})`;

  const sizedChildren = Children.map(children, (child) => {
    if (!isValidElement<{ style?: React.CSSProperties }>(child)) return child;

    return cloneElement(child, {
      style: {
        ...(child.props.style ?? {}),
        flex: `0 0 ${itemBasis}`,
        width: itemBasis,
        boxSizing: 'border-box',
      },
    });
  });

  return (
    <div
      ref={containerRef}
      className={`flex overflow-x-auto overflow-y-hidden select-none ${className}`}
      style={{
        gap,
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
        cursor: 'grab',
        scrollBehavior: 'smooth',
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    >
      {sizedChildren}
    </div>
  );
};