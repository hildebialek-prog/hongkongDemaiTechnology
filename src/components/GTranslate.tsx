import { useEffect } from "react";
import {
  setupGTranslateNavigationFix,
  preventGTranslateIntercept,
} from "@/utils/gtLinkHandler";

declare global {
  interface Window {
    gtranslateSettings?: {
      default_language: string;
      detect_browser_language?: boolean;
      languages: string[];
      wrapper_selector: string;
    };
    gt_translate_script?: () => void;
  }
}

const GTranslate = () => {
  useEffect(() => {
    // Configure GTranslate settings exactly as provided
    window.gtranslateSettings = {
      default_language: "en",
      detect_browser_language: true,
      languages: ["en", "th", "ru", "ko", "it", "ja", "zh-CN"],
      wrapper_selector: ".gtranslate_wrapper",
    };

    // Set HTML lang attribute to English by default
    if (typeof document !== "undefined") {
      document.documentElement.lang = "en";
    }

    // Prevent GTranslate from intercepting internal navigation
    const cleanupClickHandler = preventGTranslateIntercept();
    const cleanupGTSetup = setupGTranslateNavigationFix();

    // Use MutationObserver to trigger GTranslate when React content changes
    const observer = new MutationObserver((mutations) => {
      // Only trigger if there are significant DOM changes
      const hasSignificantChanges = mutations.some(
        (mutation) =>
          mutation.addedNodes.length > 0 || mutation.removedNodes.length > 0
      );

      if (hasSignificantChanges) {
        // Trigger GTranslate to re-translate when DOM changes
        if (
          typeof window !== "undefined" &&
          (window as any).gt_translate_script
        ) {
          try {
            setTimeout(() => {
              (window as any).gt_translate_script();
            }, 300);
          } catch (e) {
            // GTranslate not ready yet
          }
        }
      }
    });

    // Observe body for changes (React renders here)
    if (typeof document !== "undefined") {
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: false,
      });
    }

    return () => {
      cleanupClickHandler?.();
      if (typeof cleanupGTSetup === "function") {
        cleanupGTSetup();
      }
      observer.disconnect();
    };
  }, []);

  // Don't render wrapper div as it's already in index.html
  return null;
};

export default GTranslate;
