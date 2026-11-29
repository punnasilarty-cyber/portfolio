"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * The page's scroll and pointer animations. Rebuilt whenever `content` changes, since cards arrive late.
 * They play even where the system asks for less motion, by the owner's choice; the #calm checkbox stops them.
 */
export function useMotion(content: unknown) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const calm = document.querySelector<HTMLInputElement>("#calm");
    let stop = () => {};

    function start() {
      const undo: (() => void)[] = [];
      const context = gsap.context(() => {
        gsap.fromTo(".fx-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

        // the opening comes apart in layers: each sinks at its own pace, the code wall slowest, while the text fades
        const hero = { trigger: "#top > section:first-child", start: "top top", end: "bottom top", scrub: 0.6 };
        const layers = gsap.timeline({ scrollTrigger: hero, defaults: { ease: "none" } });
        layers.to(".hero-content", { opacity: 0 }, 0);
        const depths = { "#top > section:first-child > canvas": 70, ".hero-content h1": 90, ".hero-content > p": 160, ".hero-content > div": 230 };
        Object.entries(depths).forEach(([part, y]) => layers.to(part, { y }, 0));

        gsap.utils.toArray<HTMLElement>("main section[id]").forEach((section) => {
          const heading = section.querySelector("h2");
          gsap.from(heading, {
            y: 90,
            scale: 0.55,
            opacity: 0,
            ease: "none",
            scrollTrigger: { trigger: heading, start: "clamp(top bottom)", end: "clamp(top 65%)", scrub: 0.5 },
          });
          // the menu lights up the section on screen
          ScrollTrigger.create({
            trigger: section,
            start: "top 45%",
            end: "bottom 45%",
            toggleClass: { targets: `nav a[href="#${section.id}"]`, className: "fx-active" },
          });
          // cards flip up one after another along each row
          section.querySelectorAll(":scope > ul:not(.deck) > li").forEach((card, i) => {
            gsap.from(card, {
              y: 140,
              rotationX: -70,
              rotationY: [25, 0, -25][i % 3],
              scale: 0.8,
              opacity: 0,
              transformPerspective: 900,
              duration: 1.1,
              delay: (i % 3) * 0.14,
              ease: "back.out(1.5)",
              scrollTrigger: { trigger: card, start: "top 94%", toggleActions: "play none none reverse" },
            });
          });
        });

      });

      // pictures change the page height after the triggers are measured
      const remeasure = () => ScrollTrigger.refresh();
      document.addEventListener("load", remeasure, true);
      undo.push(() => document.removeEventListener("load", remeasure, true));

      return () => {
        context.revert();
        undo.forEach((fn) => fn());
      };
    }

    function apply() {
      stop();
      stop = calm?.checked ? () => {} : start();
    }

    apply();
    calm?.addEventListener("change", apply);
    // a panel opening or closing moves what is below it: measure again once it has settled, without rebuilding
    let settle: ReturnType<typeof setTimeout> | undefined;
    const moved = () => {
      clearTimeout(settle);
      settle = setTimeout(() => ScrollTrigger.refresh(), 700);
    };
    window.addEventListener("view-change", moved);
    return () => {
      calm?.removeEventListener("change", apply);
      window.removeEventListener("view-change", moved);
      clearTimeout(settle);
      stop();
    };
  }, [content]);
}
