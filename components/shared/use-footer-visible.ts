"use client";

import { useEffect, useState } from "react";

/** True once the page's <footer> scrolls into view, so fixed-position floating buttons can step aside instead of covering its links. */
export function useFooterVisible() {
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), {
      rootMargin: "0px 0px -15% 0px",
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return footerVisible;
}
