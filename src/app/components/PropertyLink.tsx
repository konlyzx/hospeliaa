"use client";

import { createContext, useContext, type ComponentPropsWithoutRef, type MouseEvent } from "react";

export const PropertyNavigationContext = createContext({
  newTab: false,
  saveHome: () => {},
});

export default function PropertyLink({ onClick, children, ...props }: ComponentPropsWithoutRef<"a">) {
  const { newTab, saveHome } = useContext(PropertyNavigationContext);
  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (!event.defaultPrevented && !newTab && event.button === 0 &&
        !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) saveHome();
  }
  return (
    <a {...props} target={newTab ? "_blank" : undefined} rel={newTab ? "noopener" : undefined} onClick={navigate}>
      {children}
    </a>
  );
}
