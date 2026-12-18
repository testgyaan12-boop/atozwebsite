import { useEffect } from "react";
import { decodeSectionHash, encodeSectionId } from "../lib/sectionHash";

const HEADER_OFFSET = 96;

function scrollToSection(id: string, behavior?: ScrollBehavior): boolean {
  const target = document.getElementById(id);

  if (!target) {
    return false;
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const resolvedBehavior: ScrollBehavior = behavior ?? (reduceMotion ? "auto" : "smooth");

  if (id === "main-content") {
    target.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: resolvedBehavior });
    return true;
  }

  const top =
    id === "home"
      ? 0
      : Math.max(0, target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);

  window.scrollTo({ top, behavior: resolvedBehavior });
  return true;
}

function resolveIdFromHash(hash: string): string | null {
  const raw = hash.replace(/^#/, "");

  if (!raw) {
    return null;
  }

  if (document.getElementById(raw)) {
    return raw;
  }

  const decoded = decodeSectionHash(raw);

  if (decoded && document.getElementById(decoded)) {
    return decoded;
  }

  return null;
}

export function useEncodedSectionLinks() {
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    let innerFrame = 0;
    let navigationFrame = 0;
    let cancelled = false;

    const syncFromLocation = (behavior?: ScrollBehavior) => {
      const id = resolveIdFromHash(window.location.hash);

      if (!id) {
        return false;
      }

      if (id !== "main-content") {
        const canonicalHash = `#${encodeSectionId(id)}`;
        const nextUrl = `${window.location.pathname}${window.location.search}${canonicalHash}`;

        if (window.location.hash !== canonicalHash) {
          window.history.replaceState(window.history.state, "", nextUrl);
        }
      }

      return scrollToSection(id, behavior);
    };

    const scrollToInitialLocation = () => {
      if (cancelled) {
        return;
      }

      innerFrame = requestAnimationFrame(() => {
        if (!cancelled) {
          syncFromLocation("instant");
        }
      });
    };

    const outerFrame = requestAnimationFrame(() => {
      if (document.fonts.status === "loaded") {
        scrollToInitialLocation();
      } else {
        void document.fonts.ready.then(scrollToInitialLocation);
      }
    });

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');

      if (!anchor) {
        return;
      }

      const href = anchor.getAttribute("href");

      if (!href || href === "#") {
        return;
      }

      let id: string;

      try {
        id = decodeURIComponent(href.slice(1));
      } catch {
        return;
      }

      if (!document.getElementById(id)) {
        return;
      }

      event.preventDefault();

      if (id === "main-content") {
        scrollToSection(id);
        return;
      }

      const canonicalHash = `#${encodeSectionId(id)}`;
      const nextUrl = `${window.location.pathname}${window.location.search}${canonicalHash}`;
      const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

      if (nextUrl !== currentUrl) {
        window.history.pushState({ section: id }, "", nextUrl);
      }

      scrollToSection(id);
    };

    const handleLocationChange = () => {
      cancelAnimationFrame(navigationFrame);
      navigationFrame = requestAnimationFrame(() => {
        if (window.location.hash) {
          syncFromLocation();
          return;
        }

        scrollToSection("home");
      });
    };

    document.addEventListener("click", handleClick);
    window.addEventListener("popstate", handleLocationChange);
    window.addEventListener("hashchange", handleLocationChange);

    return () => {
      cancelled = true;
      cancelAnimationFrame(outerFrame);
      cancelAnimationFrame(innerFrame);
      cancelAnimationFrame(navigationFrame);
      document.removeEventListener("click", handleClick);
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("hashchange", handleLocationChange);
    };
  }, []);
}
