import { httpClient, type HttpClient, type ApiResponse } from "@/core/http";
import type { BannerItem } from "../types/banner.types";

const FALLBACK_BANNERS: BannerItem[] = [];

interface RawBannerItem extends BannerItem {
  active?: boolean;
}

export class BannerService {
  private readonly client: HttpClient;

  constructor(client: HttpClient = httpClient) {
    this.client = client;
  }

  async getAll(): Promise<BannerItem[]> {
    try {
      const res = await this.client.get<ApiResponse<RawBannerItem[]> | RawBannerItem[]>("/banners/active", {
        params: { _t: Date.now() },
      });
      const list: RawBannerItem[] = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
          ? res.data
          : [];

      if (list.length > 0) {
        const activeList = list
          .filter((b: RawBannerItem) => b.isActive ?? b.active ?? true)
          .map((b: RawBannerItem) => ({
            ...b,
            mobileImageUrl:
              typeof b.mobileImageUrl === "string" && b.mobileImageUrl.trim().length > 0
                ? b.mobileImageUrl.trim()
                : null,
          }))
          .sort((a: BannerItem, b: BannerItem) => (a.order ?? 0) - (b.order ?? 0));

        return activeList.length > 0 ? activeList : FALLBACK_BANNERS;
      }
      return FALLBACK_BANNERS;
    } catch {
      return FALLBACK_BANNERS;
    }
  }
}

export const bannerService = new BannerService();
