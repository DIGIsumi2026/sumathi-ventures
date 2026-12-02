'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';

import {
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';

import { imageAssets } from '@/assets/imageAssets';
import '@/styles/investment-focus/business/business.css';

const slides = [
  {
    company:'THi',
    title:'Technology & Lifestyle Retail',
    image:imageAssets.investmentFocus.business.thi,
  },
  {
    company:'Sumathi Universal Trading',
    title:'Trading & Distribution',
    image:imageAssets.investmentFocus.business.trading,
  },
  {
    company:'Kookaburra Sri Lanka',
    title:'Performance Sports & Retail',
    image:imageAssets.investmentFocus.business.kookaburra,
  },
] as const;

const AUTOPLAY_DELAY = 5000;
const SWIPE_THRESHOLD = 55;

export function BusinessHero() {
  const [activeIndex,setActiveIndex] = useState(0);
  const [paused,setPaused] = useState(false);

  const pointerStartX = useRef<number | null>(null);
  const pointerCurrentX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setActiveIndex((current) =>
      (current + 1) % slides.length
    );
  },[]);

  const previousSlide = useCallback(() => {
    setActiveIndex((current) =>
      current === 0
        ? slides.length - 1
        : current - 1
    );
  },[]);

  useEffect(() => {
    if(paused) return;

    const interval = window.setInterval(
      nextSlide,
      AUTOPLAY_DELAY,
    );

    return () => {
      window.clearInterval(interval);
    };
  },[
    activeIndex,
    nextSlide,
    paused,
  ]);

  const handlePointerDown = (
    event:ReactPointerEvent<HTMLDivElement>,
  ) => {
    pointerStartX.current = event.clientX;
    pointerCurrentX.current = event.clientX;

    setPaused(true);
  };

  const handlePointerMove = (
    event:ReactPointerEvent<HTMLDivElement>,
  ) => {
    if(pointerStartX.current === null) {
      return;
    }

    pointerCurrentX.current = event.clientX;
  };

  const handlePointerEnd = () => {
    if(
      pointerStartX.current !== null &&
      pointerCurrentX.current !== null
    ) {
      const distance =
        pointerCurrentX.current -
        pointerStartX.current;

      if(Math.abs(distance) >= SWIPE_THRESHOLD) {
        if(distance < 0) {
          nextSlide();
        } else {
          previousSlide();
        }
      }
    }

    pointerStartX.current = null;
    pointerCurrentX.current = null;

    setPaused(false);
  };

  const goToSlide = (index:number) => {
    setActiveIndex(index);
  };

  return (
    <section
      className="sv-business-hero"
      aria-label="Sumathi Ventures business portfolio"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="sv-business-hero__viewport"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        <div
          className="sv-business-hero__track"
          style={{
            transform:
              `translate3d(-${activeIndex * 100}%,0,0)`,
          }}
        >
          {slides.map((slide,index) => (
            <article
              key={slide.company}
              className="sv-business-hero__slide"
              aria-hidden={index !== activeIndex}
            >
              <img
                src={slide.image}
                alt=""
                className="sv-business-hero__image"
                draggable={false}
              />

              <div
                className="sv-business-hero__overlay"
                aria-hidden="true"
              />

              <div className="sv-business-hero__content">
                <span>
                  {slide.company}
                </span>

                <h1>
                  {slide.title}
                </h1>
              </div>
            </article>
          ))}
        </div>

        <div className="sv-business-hero__controls">
          <button
            type="button"
            onClick={previousSlide}
            aria-label="Previous business"
          >
            <ArrowLeft
              size={20}
              strokeWidth={1.7}
            />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next business"
          >
            <ArrowRight
              size={20}
              strokeWidth={1.7}
            />
          </button>
        </div>

        <div
          className="sv-business-hero__pagination"
          aria-label="Business slides"
        >
          {slides.map((slide,index) => (
            <button
              key={slide.company}
              type="button"
              className={
                index === activeIndex
                  ? 'is-active'
                  : ''
              }
              aria-label={`Show ${slide.company}`}
              aria-current={
                index === activeIndex
                  ? 'true'
                  : undefined
              }
              onClick={() => goToSlide(index)}
            >
              <span />
            </button>
          ))}
        </div>

        <div className="sv-business-hero__counter">
          <span>
            {String(activeIndex + 1).padStart(2,'0')}
          </span>

          <i />

          <span>
            {String(slides.length).padStart(2,'0')}
          </span>
        </div>
      </div>
    </section>
  );
}