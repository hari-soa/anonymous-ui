import { useEffect, useRef, useState } from "react";

export const LINE_HEIGHT = 32;
export const PAGE_GAP = 32;

export const countPages = (scrollWidth, width) =>
  width ? Math.max(1, Math.round((scrollWidth + PAGE_GAP) / (width + PAGE_GAP))) : 1;

export const usePageLayout = (content) => {
  const bodyRef = useRef(null);
  const sheetRef = useRef(null);
  const textRef = useRef(null);
  const [layout, setLayout] = useState({ pageCount: 1, step: 0 });

  useEffect(() => {
    const measure = () => {
      const body = bodyRef.current;
      const text = textRef.current;

      if (!body || !text) return;

      const lines = Math.floor(body.clientHeight / LINE_HEIGHT);
      sheetRef.current.style.height = lines ? `${lines * LINE_HEIGHT}px` : "";

      const width = text.getBoundingClientRect().width;
      text.style.columnWidth = width ? `${width}px` : "";
      const isRightToLeft = getComputedStyle(text).direction === "rtl";

      setLayout({
        pageCount: countPages(text.scrollWidth, width),
        step: (width + PAGE_GAP) * (isRightToLeft ? 1 : -1),
      });
    };

    measure();
    document.fonts?.ready.then(measure);

    if (!window.ResizeObserver) return;

    const observer = new ResizeObserver(measure);
    observer.observe(bodyRef.current);

    return () => observer.disconnect();
  }, [content]);

  return { bodyRef, sheetRef, textRef, ...layout };
};
