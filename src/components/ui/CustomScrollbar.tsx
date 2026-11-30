'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';

import '@/styles/custom-scrollbar.css';

const DESKTOP_QUERY = '(width > 980px) and (hover: hover) and (pointer: fine)';
const HIDE_DELAY = 850;
const MIN_THUMB_HEIGHT = 48;

export function CustomScrollbar() {
  const [visible, setVisible] = useState(false);
  const [thumbHeight, setThumbHeight] = useState(60);
  const [thumbTop, setThumbTop] = useState(0);
  const [dragging, setDragging] = useState(false);
  const thumb = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | undefined>(undefined);
  const drag = useRef<{ pointerId: number; startY: number; startScroll: number } | null>(null);
  const geometry = useRef({ scrollRange: 0, thumbTravel: 0 });

  const clearHideTimer = useCallback(() => {
    window.clearTimeout(hideTimer.current);
  }, []);

  const scheduleHide = useCallback(() => {
    clearHideTimer();
    if (!drag.current) {
      hideTimer.current = window.setTimeout(() => setVisible(false), HIDE_DELAY);
    }
  }, [clearHideTimer]);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    let frame: number | null = null;
    let reveal = false;

    const reset = () => {
      clearHideTimer();
      setVisible(false);
      setDragging(false);
      const pointerId = drag.current?.pointerId;
      drag.current = null;
      if (pointerId !== undefined && thumb.current?.hasPointerCapture(pointerId)) {
        thumb.current.releasePointerCapture(pointerId);
      }
    };

    const measure = () => {
      frame = null;
      const shouldReveal = reveal;
      reveal = false;
      const viewportHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollRange = documentHeight - viewportHeight;

      if (!desktop.matches || scrollRange <= 0 || viewportHeight <= 0) {
        geometry.current = { scrollRange: 0, thumbTravel: 0 };
        reset();
        return;
      }

      const height = Math.min(viewportHeight, Math.max(MIN_THUMB_HEIGHT, viewportHeight ** 2 / documentHeight));
      const thumbTravel = viewportHeight - height;
      const progress = Math.max(0, Math.min(1, window.scrollY / scrollRange));
      geometry.current = { scrollRange, thumbTravel };
      setThumbHeight(height);
      setThumbTop(progress * thumbTravel);

      if (shouldReveal) {
        setVisible(true);
        scheduleHide();
      }
    };

    const updateSize = () => {
      frame ??= window.requestAnimationFrame(measure);
    };
    const handleScroll = () => {
      if (!desktop.matches) return;
      reveal = true;
      updateSize();
    };

    const observer = new ResizeObserver(updateSize);
    observer.observe(document.documentElement);
    observer.observe(document.body);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateSize);
    desktop.addEventListener('change', updateSize);
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateSize);
      desktop.removeEventListener('change', updateSize);
      if (frame !== null) window.cancelAnimationFrame(frame);
      clearHideTimer();
    };
  }, [clearHideTimer, scheduleHide]);

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (!visible || drag.current || event.button !== 0 || event.pointerType === 'touch' || geometry.current.thumbTravel <= 0) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { pointerId: event.pointerId, startY: event.clientY, startScroll: window.scrollY };
    clearHideTimer();
    setDragging(true);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const activeDrag = drag.current;
    const { scrollRange, thumbTravel } = geometry.current;
    if (activeDrag?.pointerId !== event.pointerId || thumbTravel <= 0) return;

    const offset = (event.clientY - activeDrag.startY) * scrollRange / thumbTravel;
    const top = Math.max(0, Math.min(scrollRange, activeDrag.startScroll + offset));
    window.scrollTo({ top, behavior: 'auto' });
  }

  function finishDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (drag.current?.pointerId !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
    scheduleHide();
  }

  return (
    <div
      className={`sv-custom-scrollbar${visible || dragging ? ' is-visible' : ''}${dragging ? ' is-dragging' : ''}`}
      aria-hidden="true"
    >
      <div
        ref={thumb}
        className="sv-custom-scrollbar__thumb"
        style={{ height: thumbHeight, transform: `translateY(${thumbTop}px)` }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
      />
    </div>
  );
}
