import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { defaultSiteConfig, type SiteConfig } from "../config/siteConfig";
import { fetchSiteConfig, saveSiteConfig } from "../config/siteConfigApi";

type SiteConfigContextValue = {
  config: SiteConfig;
  loading: boolean;
  refresh: () => Promise<void>;
  save: (next: SiteConfig) => Promise<{ mode: "api" | "remote" | "local"; message?: string }>;
};

const SiteConfigContext = createContext<SiteConfigContextValue | null>(null);

export function SiteConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<SiteConfig>(defaultSiteConfig);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    setLoading(true);
    try {
      const next = await fetchSiteConfig();
      setConfig(next);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refresh();
  }, []);

  const value = useMemo<SiteConfigContextValue>(
    () => ({
      config,
      loading,
      refresh,
      save: async (next) => {
        const result = await saveSiteConfig(next);
        setConfig(next);
        return result;
      },
    }),
    [config, loading]
  );

  return <SiteConfigContext.Provider value={value}>{children}</SiteConfigContext.Provider>;
}

export function useSiteConfig() {
  const ctx = useContext(SiteConfigContext);
  if (!ctx) throw new Error("useSiteConfig must be used within SiteConfigProvider");
  return ctx;
}
