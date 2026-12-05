import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  DEFAULT_SITE_SETTINGS,
  fetchSiteSettings,
} from '../services/siteSettingsService';

const SiteSettingsContext = createContext({
  brandConfig: DEFAULT_SITE_SETTINGS.brand,
  servicePackages: DEFAULT_SITE_SETTINGS.packages,
  faqItems: DEFAULT_SITE_SETTINGS.faqs,
  pageCopy: DEFAULT_SITE_SETTINGS.pageCopy,
  settingsLoaded: false,
  settingsError: '',
  refreshSiteSettings: async () => {},
});

export function SiteSettingsProvider({ children }) {
  const [brandConfig, setBrandConfig] = useState(DEFAULT_SITE_SETTINGS.brand);
  const [servicePackages, setServicePackages] = useState(DEFAULT_SITE_SETTINGS.packages);
  const [faqItems, setFaqItems] = useState(DEFAULT_SITE_SETTINGS.faqs);
  const [pageCopy, setPageCopy] = useState(DEFAULT_SITE_SETTINGS.pageCopy);
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const [settingsError, setSettingsError] = useState('');

  const refreshSiteSettings = useCallback(async () => {
    const res = await fetchSiteSettings();
    setBrandConfig(res.brand);
    setServicePackages(res.packages);
    setFaqItems(res.faqs);
    setPageCopy(res.pageCopy || DEFAULT_SITE_SETTINGS.pageCopy);
    setSettingsError(res.error || '');
    setSettingsLoaded(true);
  }, []);

  useEffect(() => {
    refreshSiteSettings();
  }, [refreshSiteSettings]);

  return (
    <SiteSettingsContext.Provider
      value={{
        brandConfig,
        servicePackages,
        faqItems,
        pageCopy,
        settingsLoaded,
        settingsError,
        refreshSiteSettings,
      }}
    >
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}
