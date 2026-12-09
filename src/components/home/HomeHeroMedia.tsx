"use client";

import { useRef } from "react";
import { useDeferredHeroVideo } from "@/components/sections/HeroVideo";
import { homeHeroPortraitFrame, homeHeroVideo, homeHeroVideoFrame } from "@/data/brand";
import { useUi } from "@/i18n/client";
import "@/styles/ai-label.css";

/** Phones (≤600px) get the vertical crop and no video; wider screens get the landscape frame, then the video. */
const PHONE = "(max-width: 600px)";

/**
 * Homepage hero. A still paints first and is the LCP: on phones a 9:16 crop of the footage that fills the portrait
 * screen, elsewhere the video's opening frame. The <picture> sits in the server HTML, so the browser's preload scanner
 * finds it and fetches only the crop that matches the screen. The video has no poster of its own (that would make
 * phones download the landscape frame as well); until its first frame plays it is transparent over the still. Each
 * tier's video file is attached only after the page has loaded, never on phones and never with
 * prefers-reduced-motion, Save-Data or a slow connection, where the still stays (see useDeferredHeroVideo).
 */
export default function HomeHeroMedia() {
  const ref = useRef<HTMLVideoElement>(null);
  const ui = useUi();
  const attached = useDeferredHeroVideo(ref, "(min-width: 601px)");

  return (
    <>
      <picture>
        <source
          media={PHONE}
          srcSet={`${homeHeroPortraitFrame(480, 854)} 480w, ${homeHeroPortraitFrame(720, 1280)} 720w, ${homeHeroPortraitFrame(1080, 1920)} 1080w`}
          sizes="100vw"
        />
        <img
          className="home-hero-still"
          src={homeHeroVideoFrame(1280, 720)}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <video
        ref={ref}
        className="home-hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
      >
        {attached && (
          <>
            <source src={homeHeroVideo(1280, 720)} type="video/mp4" media="(max-width: 1040px)" />
            <source src={homeHeroVideo(1920, 1080)} type="video/mp4" />
          </>
        )}
      </video>
      <span className="ai-label ai-label--hero">{ui.imageLabel.unverifiedFootage}</span>
    </>
  );
}
