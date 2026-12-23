export function youtubeVideoId(value: string) {
  if (typeof value !== "string") return null;
  const input = value.trim();
  const isVideoId = (candidate: string | null) =>
    Boolean(candidate && /^[A-Za-z0-9_-]{11}$/.test(candidate) && !/^(?:placeholder|([A-Za-z0-9_-])\1{10})$/i.test(candidate));
  if (isVideoId(input)) return input;

  try {
    const url = new URL(input.includes("://") ? input : `https://${input}`);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;

    const hostname = url.hostname.toLowerCase();
    let videoId: string | null = null;
    if (hostname === "youtu.be") {
      videoId = url.pathname.split("/")[1] || null;
    } else if (["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com"].includes(hostname)) {
      if (url.pathname === "/watch") videoId = url.searchParams.get("v");
      else videoId = url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1] || null;
    }

    return videoId && isVideoId(videoId) ? videoId : null;
  } catch { return null; }
}

export function videoFileUrl(value: string) {
  if (typeof value !== "string") return null;
  const input = value.trim();
  const isRootRelative = input.startsWith("/") && !input.startsWith("//");
  if (!input || /^(?:coming soon|placeholder|tbd|todo)$/i.test(input) || (!isRootRelative && !/^https?:\/\//i.test(input))) return null;

  try {
    const url = new URL(input, "https://skillduckcourses.site");
    const hostname = url.hostname.toLowerCase();
    const isYouTubeHost = hostname === "youtu.be" || hostname === "youtube.com" || hostname.endsWith(".youtube.com") || hostname === "youtube-nocookie.com" || hostname.endsWith(".youtube-nocookie.com");
    if ((url.protocol !== "http:" && url.protocol !== "https:") || isYouTubeHost || (isRootRelative && url.pathname === "/")) return null;
    return input;
  } catch { return null; }
}