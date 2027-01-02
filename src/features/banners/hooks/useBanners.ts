import { useState, useEffect, useMemo } from "react";
import { bannerService } from "../services/banner.service";
import type { BannerItem } from "../types/banner.types";

const MOBILE_MEDIA_QUERY = "(max-width: 767px)";

function detectIsMobileViewport(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(MOBILE_MEDIA_QUERY).matches;
}

export function useBanners() {
  const [banners, setBanners] = useState<BannerItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(detectIsMobileViewport);

  useEffect(() => {
    let isMounted = true;
    bannerService
      .getAll()
      .then((data) => {
        if (isMounted) setBanners(data);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mql = window.matchMedia(MOBILE_MEDIA_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      setIsMobileViewport(event.matches);
    };
    setIsMobileViewport(mql.matches);
    mql.addEventListener("change", onChange);
    return () => {
      mql.removeEventListener("change", onChange);
    };
  }, []);

  /**
   * Em smartphones (< 768px), apenas banners com `mobileImageUrl` preenchida são exibidos
   * (conteúdo exclusivamente desktop não é exibido no mobile).
   */
  const visibleBanners = useMemo(() => {
    if (isMobileViewport) {
      return banners.filter((b) => Boolean(b.mobileImageUrl && b.mobileImageUrl.trim()));
    }
    return banners.filter((b) => Boolean(b.imageUrl && b.imageUrl.trim()));
  }, [banners, isMobileViewport]);

  return { banners, visibleBanners, isMobileViewport, loading };
}
