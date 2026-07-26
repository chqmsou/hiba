"use client";

import { ReactNode } from "react";

export function GlitchText({
  children,
  as: Tag = "span",
  className = "",
}: {
  children: ReactNode;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
}) {
  const text = typeof children === "string" ? children : "";
  return (
    <Tag className={`relative inline-block ${className}`} data-text={text}>
      <span className="relative z-10">{children}</span>
      {text && (
        <>
          <span
            aria-hidden
            className="absolute left-0 top-0 z-0 text-bloodrose/60 [clip-path:inset(0_0_60%_0)] [transform:translate(1px,-1px)] select-none"
          >
            {children}
          </span>
          <span
            aria-hidden
            className="absolute left-0 top-0 z-0 text-brokenrose/60 [clip-path:inset(60%_0_0_0)] [transform:translate(-1px,1px)] select-none"
          >
            {children}
          </span>
        </>
      )}
    </Tag>
  );
}
