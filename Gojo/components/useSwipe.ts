import { useRef, type MouseEvent, type TouchEvent } from "react";

// A vertical scroll, pinch, or gesture in a nested search dialog must leave the photo alone.
export function useSwipe(move: (step: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  return {
    onPointerDown() {
      swiped.current = false;
    },
    onTouchStart(event: TouchEvent<HTMLElement>) {
      const touch = event.touches[0];
      const nested = event.target instanceof Element &&
        event.target.closest("dialog") !== event.currentTarget.closest("dialog");
      start.current = !nested && event.touches.length === 1
        ? { x: touch.clientX, y: touch.clientY }
        : null;
    },
    onTouchCancel() {
      start.current = null;
    },
    onTouchEnd(event: TouchEvent<HTMLElement>) {
      const origin = start.current;
      start.current = null;
      if (!origin) return;
      const touch = event.changedTouches[0];
      const dx = origin.x - touch.clientX;
      const dy = origin.y - touch.clientY;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) {
        swiped.current = true;
        move(dx > 0 ? 1 : -1);
      }
    },
    onClickCapture(event: MouseEvent<HTMLElement>) {
      if (swiped.current && event.detail > 0) event.stopPropagation();
      swiped.current = false;
    },
  };
}
