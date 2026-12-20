"use client";

import { useState } from "react";

export default function AppLogo({
  name,
  domain,
  size = 64,
}: {
  name: string;
  domain: string;
  size?: number;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        style={{ width: size, height: size }}
        className="flex items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 text-2xl font-bold text-white"
      >
        {name.charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
      alt={name}
      width={size}
      height={size}
      loading="lazy"
      onError={() => setFailed(true)}
      style={{ width: size, height: size }}
      className="rounded-2xl bg-white object-contain p-1 shadow"
    />
  );
}