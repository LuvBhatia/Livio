/** Reliable avatar URLs (DiceBear + UI Avatars fallback). */

export function getGeneratedAvatarUrl(name) {
  const seed = encodeURIComponent((name || "User").trim() || "User");
  return `https://api.dicebear.com/7.x/initials/png?seed=${seed}&size=128`;
}

export function getRandomAvatarUrl(seed) {
  const s = seed || `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  return `https://api.dicebear.com/7.x/avataaars/png?seed=${encodeURIComponent(s)}&size=128`;
}

const BROKEN_AVATAR_HOSTS = ["avatar.iran.liara.run"];

export function resolveAvatarUrl(profilePic, name) {
  if (typeof profilePic === "string" && profilePic.trim().startsWith("http")) {
    const url = profilePic.trim();
    const isBrokenHost = BROKEN_AVATAR_HOSTS.some((host) => url.includes(host));
    if (!isBrokenHost) return url;
  }
  return getGeneratedAvatarUrl(name);
}
