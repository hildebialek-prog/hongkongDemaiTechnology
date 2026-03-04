import { useState, useEffect, useRef } from "react";
import { getCurrentLanguage } from "@/utils/translations";

/**
 * Hook to detect and track current language changes
 * Updates when GTranslate changes the language
 */
export const useLanguage = () => {
  const [currentLang, setCurrentLang] = useState<string>(() =>
    getCurrentLanguage()
  );
  const langRef = useRef(currentLang);

  useEffect(() => {
    // Update ref whenever currentLang changes
    langRef.current = currentLang;
  }, [currentLang]);

  useEffect(() => {
    // Function to detect language change
    const detectLanguageChange = () => {
      const newLang = getCurrentLanguage();
      if (newLang !== langRef.current) {
        langRef.current = newLang;
        setCurrentLang(newLang);
      }
    };

    // Check for language changes periodically (reduced frequency for better performance)
    const interval = setInterval(detectLanguageChange, 1000);

    // Also listen for GTranslate language change events
    const handleLanguageChange = () => {
      // Small delay to let GTranslate update the DOM
      setTimeout(detectLanguageChange, 300);
    };

    // Listen for various events that might indicate language change
    window.addEventListener("hashchange", handleLanguageChange);
    window.addEventListener("storage", handleLanguageChange);

    // Observe HTML lang attribute changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === "attributes" &&
          mutation.attributeName === "lang"
        ) {
          detectLanguageChange();
        }
      });
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
      subtree: false,
    });

    // Initial check
    detectLanguageChange();

    return () => {
      clearInterval(interval);
      window.removeEventListener("hashchange", handleLanguageChange);
      window.removeEventListener("storage", handleLanguageChange);
      observer.disconnect();
    };
  }, []); // Empty dependency array - only run once

  return currentLang;
};

