import { YouTubeVideoResponse } from "@/api/youTube_api/types";
import { VIDEO_TYPES, type VideoType } from "./constants";

export const formatDuration = (seconds: number): string => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const pad = (n: number) => n.toString().padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
};

export const formatViews = (count: number): string => {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}K`;
  return count.toString();
};

export const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const getThumbnailUrl = (youtubeId: string): string =>
  `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;

const YOUTUBE_ID = /^[\w-]{11}$/;

// Понимает youtu.be/ID, youtube.com/watch?v=ID, /embed/, /shorts/, /live/ и просто ID
export const extractYoutubeId = (input: string): string | null => {
  const value = input.trim();
  if (YOUTUBE_ID.test(value)) return value;

  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^(www|m)\./, "");
    let id: string | null = null;

    if (host === "youtu.be") {
      id = url.pathname.slice(1).split("/")[0];
    } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      if (url.pathname === "/watch") {
        id = url.searchParams.get("v");
      } else {
        id =
          url.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})/)?.[1] ??
          null;
      }
    }

    return id && YOUTUBE_ID.test(id) ? id : null;
  } catch {
    return null;
  }
};

export const parseTags = (value?: string): string[] => {
  if (!value) return [];
  const seen = new Set<string>();

  return value
    .split(",")
    .map((tag) => tag.trim().replace(/^#/, "").toLowerCase())
    .filter((tag) => {
      if (!tag || seen.has(tag)) return false;
      seen.add(tag);
      return true;
    })
    .slice(0, 5);
};

export const countByType = (
  videos: YouTubeVideoResponse[],
): Partial<Record<VideoType, number>> =>
  VIDEO_TYPES.reduce<Partial<Record<VideoType, number>>>((acc, type) => {
    const count = videos.filter((v) => v.videoType === type).length;
    if (count > 0) acc[type] = count;
    return acc;
  }, {});
