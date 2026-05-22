import { useMemo, useState } from "react";
import { getGeneratedAvatarUrl, resolveAvatarUrl } from "../lib/avatarUrl";

function initialsFromName(name) {
  if (!name || typeof name !== "string") return "?";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const a = parts[0]?.[0] || "?";
  const b = parts.length > 1 ? parts[parts.length - 1]?.[0] : "";
  return (a + b).toUpperCase();
}

function AvatarImage({ primarySrc, name, size, className }) {
  const [stage, setStage] = useState(0);

  const initials = useMemo(() => initialsFromName(name), [name]);
  const px = typeof size === "number" ? size : 40;
  const boxStyle = { width: px, height: px, minWidth: px, minHeight: px };
  const initialsStyle = {
    fontSize: Math.max(12, Math.round(px * 0.38)),
    lineHeight: 1,
  };

  if (stage >= 2) {
    return (
      <div className={`avatar placeholder shrink-0 ${className}`}>
        <div
          style={{
            ...boxStyle,
            backgroundColor: "#4f46e5",
            color: "#ffffff",
          }}
          className="rounded-full flex items-center justify-center select-none"
        >
          <span style={initialsStyle} className="font-semibold tracking-wide">
            {initials}
          </span>
        </div>
      </div>
    );
  }

  const imgSrc = stage === 0 ? primarySrc : getGeneratedAvatarUrl(name);

  return (
    <div className={`avatar shrink-0 ${className}`}>
      <div style={boxStyle} className="rounded-full bg-base-300 overflow-hidden">
        <img
          src={imgSrc}
          alt={name || "Avatar"}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setStage((s) => s + 1)}
          className="w-full h-full object-cover block"
        />
      </div>
    </div>
  );
}

export default function Avatar({ src, name, size = 40, className = "" }) {
  const primarySrc = useMemo(() => resolveAvatarUrl(src, name), [src, name]);

  return (
    <AvatarImage
      key={primarySrc}
      primarySrc={primarySrc}
      name={name}
      size={size}
      className={className}
    />
  );
}
