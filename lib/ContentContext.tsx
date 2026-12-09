"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  SiteContent,
  defaultSiteContent,
  THEMES,
  CONTENT_STORAGE_KEY,
  THEME_STORAGE_KEY,
} from "./content";

interface ContentContextType {
  content: SiteContent;
  theme: string;
  updateContent: (newContent: SiteContent) => Promise<void>;
  updateTheme: (themeName: string) => void;
  resetContent: () => Promise<void>;
  isLoaded: boolean;
}

const ContentContext = createContext<ContentContextType>({
  content: defaultSiteContent,
  theme: "royal-blueprint",
  updateContent: async () => {},
  updateTheme: () => {},
  resetContent: async () => {},
  isLoaded: false,
});

function applyThemeVars(themeKey: string) {
  if (typeof document === "undefined") return;
  const selected = THEMES[themeKey] || THEMES["royal-blueprint"];
  const root = document.documentElement;
  Object.entries(selected.vars).forEach(([k, v]) => {
    root.style.setProperty(k, v);
  });
  root.dataset.theme = themeKey;
  root.dataset.themeMode = selected.mode;
}

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(defaultSiteContent);
  const [theme, setThemeState] = useState<string>("royal-blueprint");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    // 1. Instant local hydration (0ms wait)
    try {
      const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (storedTheme && THEMES[storedTheme]) {
        setThemeState(storedTheme);
        applyThemeVars(storedTheme);
      } else {
        applyThemeVars("royal-blueprint");
      }

      const storedContent = localStorage.getItem(CONTENT_STORAGE_KEY);
      if (storedContent) {
        const parsed = JSON.parse(storedContent);
        if (parsed && parsed.brand && parsed.services && parsed.projects) {
          setContent(parsed);
        }
      }
    } catch {
      applyThemeVars("royal-blueprint");
    }
    setIsLoaded(true);

    // 2. Background sync with server JSON store
    fetch("/api/content")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || !data.brand || !data.services || !data.projects) return;
        setContent(data);
        const serverTheme = data.theme && THEMES[data.theme] ? data.theme : "royal-blueprint";
        setThemeState(serverTheme);
        applyThemeVars(serverTheme);
        try {
          localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(data));
          localStorage.setItem(THEME_STORAGE_KEY, serverTheme);
        } catch {}
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const updateContent = useCallback(async (newContent: SiteContent) => {
    setContent(newContent);
    try {
      localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(newContent));
    } catch {}
    try {
      await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newContent),
      });
    } catch {}
  }, []);

  const updateTheme = useCallback((themeName: string) => {
    const validKey = THEMES[themeName] ? themeName : "royal-blueprint";
    setThemeState(validKey);
    applyThemeVars(validKey);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, validKey);
    } catch {}

    setContent((prev) => {
      const updated = { ...prev, theme: validKey };
      try {
        localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(updated));
      } catch {}
      fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      }).catch(() => {});
      return updated;
    });
  }, []);

  const resetContent = useCallback(async () => {
    setContent(defaultSiteContent);
    setThemeState(defaultSiteContent.theme);
    applyThemeVars(defaultSiteContent.theme);
    try {
      localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(defaultSiteContent));
      localStorage.setItem(THEME_STORAGE_KEY, defaultSiteContent.theme);
    } catch {}
    try {
      await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(defaultSiteContent),
      });
    } catch {}
  }, []);

  const value = useMemo(
    () => ({ content, theme, updateContent, updateTheme, resetContent, isLoaded }),
    [content, theme, updateContent, updateTheme, resetContent, isLoaded]
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  return useContext(ContentContext);
}
