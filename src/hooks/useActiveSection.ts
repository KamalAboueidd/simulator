import { useState, useEffect } from 'react';

export function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    if (sectionIds.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the visible section with the highest intersection ratio
        let maxRatio = 0;
        let mostVisibleId = '';

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Adjust threshold or select the topmost intersecting element
            if (entry.intersectionRatio > maxRatio) {
              maxRatio = entry.intersectionRatio;
              mostVisibleId = entry.target.id;
            }
          }
        });

        if (mostVisibleId) {
          setActiveId(mostVisibleId);
        }
      },
      {
        root: null,
        rootMargin: '-80px 0px -60% 0px', // Trigger when header enters top 40% of screen
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [sectionIds]);

  return activeId;
}
