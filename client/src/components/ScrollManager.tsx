import { useEffect, useRef } from "react";
import { useLocation } from "wouter";

type ScrollStore = Record<string, number>;

const STORAGE_KEY = "csharp-oop-course:scroll-positions";

function loadStore(): ScrollStore {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as ScrollStore;
  } catch {
    return {};
  }
}

function saveStore(store: ScrollStore) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore
  }
}

function isLessonRoute(pathname: string) {
  return pathname.startsWith("/lesson/");
}

export default function ScrollManager() {
  const [location] = useLocation();

  const prevLocationRef = useRef<string | null>(null);
  const storeRef = useRef<ScrollStore>(loadStore());

  // Track whether the last navigation came from browser back/forward.
  const lastNavWasPopRef = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      lastNavWasPopRef.current = true;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const prev = prevLocationRef.current;

    // Save previous scroll position (only meaningful for pages like Home that scroll)
    if (prev) {
      storeRef.current[prev] = window.scrollY ?? 0;
      saveStore(storeRef.current);
    }

    // Decide where to scroll for the new location
    const next = location;

    // Always scroll to top for any lesson navigation (home -> lesson, lesson -> lesson, etc.)
    if (isLessonRoute(next)) {
      // Wait for the new page to render
      requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: "auto" }));
    } else if (next === "/") {
      // When returning to Home, restore the last stored position.
      // This supports both:
      // - browser Back (POP)
      // - clicking a Home link (PUSH)
      const y = storeRef.current["/"] ?? 0;

      // If this came from a POP navigation, the browser might attempt its own scroll restoration.
      // We enforce our own behavior to keep it predictable.
      requestAnimationFrame(() => window.scrollTo({ top: y, left: 0, behavior: "auto" }));
    } else {
      // For any other route, default to top.
      requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: "auto" }));
    }

    // Reset POP flag and update prev
    lastNavWasPopRef.current = false;
    prevLocationRef.current = next;
  }, [location]);

  return null;
}
