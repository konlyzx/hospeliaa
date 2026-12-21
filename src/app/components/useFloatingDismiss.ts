"use client";

import { useEffect, useRef, type RefObject } from "react";

type Channel = "assistant" | "whatsapp";
const activationEvent = "hospelia:floating-panel";

export function activateFloatingPanel(channel: Channel) {
  window.dispatchEvent(new CustomEvent<Channel>(activationEvent, { detail: channel }));
}

export function useFloatingDismiss(
  channel: Channel,
  open: boolean,
  launcher: RefObject<HTMLElement | null>,
  panel: RefObject<HTMLElement | null>,
  close: (restoreFocus?: boolean) => void,
) {
  const onClose = useRef(close);
  useEffect(() => { onClose.current = close; }, [close]);

  useEffect(() => {
    if (!open) return;

    function pointerDown(event: PointerEvent) {
      const path = event.composedPath();
      if ((launcher.current && path.includes(launcher.current)) ||
          (panel.current && path.includes(panel.current))) return;
      onClose.current(false);
    }

    function keyDown(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      event.preventDefault();
      onClose.current(true);
    }

    function activate(event: Event) {
      if ((event as CustomEvent<Channel>).detail !== channel) onClose.current(false);
    }

    document.addEventListener("pointerdown", pointerDown);
    document.addEventListener("keydown", keyDown);
    window.addEventListener(activationEvent, activate);
    return () => {
      document.removeEventListener("pointerdown", pointerDown);
      document.removeEventListener("keydown", keyDown);
      window.removeEventListener(activationEvent, activate);
    };
  }, [channel, open, launcher, panel]);
}
