/**
 * Utility to prevent GTranslate from intercepting React Router navigation
 * This ensures smooth navigation without page reloads when GTranslate is active
 */

export const preventGTranslateIntercept = () => {
  if (typeof window === "undefined") return;

  // Prevent GTranslate from reloading page on internal navigation
  const handleLinkClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const link = target.closest<HTMLAnchorElement>("a[href]");

    if (link) {
      const href = link.getAttribute("href");
      
      // Fix href if missing leading slash for internal routes
      if (href && !href.startsWith("http") && !href.startsWith("mailto:") && !href.startsWith("tel:") && !href.startsWith("#") && !href.startsWith("/")) {
        // This is an internal route without leading slash - fix it
        const fixedHref = `/${href}`;
        link.setAttribute("href", fixedHref);
      }

      // Ensure all internal links are marked
      if (href && (href.startsWith("/") || href.startsWith("#"))) {
        if (link.getAttribute("data-router-link") !== "true") {
          // Mark as React Router link
          link.setAttribute("data-router-link", "true");
          link.setAttribute("data-gt-skip", "true");
        }
      }
    }
  };

  // Use capture phase to intercept before GTranslate
  document.addEventListener("click", handleLinkClick, true);

  return () => {
    document.removeEventListener("click", handleLinkClick, true);
  };
};

export const setupGTranslateNavigationFix = (): (() => void) | void => {
  if (typeof window === "undefined") return;

  let observer: MutationObserver | null = null;

  // Wait for GTranslate to load
  const checkGTranslate = setInterval(() => {
    const gtScript = document.querySelector('script[src*="gtranslate"]');
    
    if (gtScript) {
      clearInterval(checkGTranslate);
      
      // Prevent GTranslate from intercepting internal links
      const preventIntercept = () => {
        const allLinks = document.querySelectorAll<HTMLAnchorElement>("a[href]");
        
        allLinks.forEach((link) => {
          const href = link.getAttribute("href");
          
          // Fix href if missing leading slash for internal routes
          if (href && !href.startsWith("http") && !href.startsWith("mailto:") && !href.startsWith("tel:") && !href.startsWith("#") && !href.startsWith("/")) {
            const fixedHref = `/${href}`;
            link.setAttribute("href", fixedHref);
          }

          // Mark internal links
          if (href && (href.startsWith("/") || href.startsWith("#"))) {
            if (link.getAttribute("data-router-link") !== "true") {
              link.setAttribute("data-router-link", "true");
              link.setAttribute("data-gt-skip", "true");
              // Prevent default GTranslate behavior
              if ((link as any).gt_click) {
                delete (link as any).gt_click;
              }
              // Remove any GTranslate click handlers
              if ((link as any).onclick) {
                const onclick = (link as any).onclick;
                if (onclick.toString().includes("gtranslate") || onclick.toString().includes("gt_")) {
                  (link as any).onclick = null;
                }
              }
            }
          }
        });
      };

      // Run immediately and observe DOM changes
      preventIntercept();
      
      observer = new MutationObserver(() => {
        preventIntercept();
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }
  }, 100);

  // Cleanup after 10 seconds if GTranslate doesn't load
  const timeoutId = setTimeout(() => {
    clearInterval(checkGTranslate);
  }, 10000);

  // Return cleanup function
  return () => {
    clearInterval(checkGTranslate);
    clearTimeout(timeoutId);
    if (observer) {
      observer.disconnect();
    }
  };
};

