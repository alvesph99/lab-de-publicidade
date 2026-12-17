import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { method } from "./method";
import { services } from "./services";
import { manifesto } from "./manifesto";
import { work } from "./work";
import { smooth } from "../lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);
await document.fonts.ready;
const media = gsap.matchMedia();
media.add("(prefers-reduced-motion:no-preference)", () => {
  gsap.to(".art", {
    yPercent: -8,
    ease: "none",
    scrollTrigger: {
      trigger: "#inicio",
      start: "top top",
      end: "bottom top",
      scrub: 1,
    },
  });
  for (const title of document.querySelectorAll("h2:not(#manifesto)")) {
    if (title.getBoundingClientRect().top < innerHeight) continue;
    SplitText.create(title, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.08,
          scrollTrigger: { trigger: title, start: "top 90%", once: true },
        }),
    });
  }
  gsap.from(".offers article", {
    opacity: 0,
    duration: 0.9,
    stagger: 0.12,
    scrollTrigger: { trigger: ".offers", start: "top 85%", once: true },
  });
  gsap.from(".offers path", {
    strokeDasharray: 24,
    strokeDashoffset: 24,
    stagger: 0.04,
    scrollTrigger: { trigger: ".offers", start: "top 85%", once: true },
  });
  gsap.from("tbody tr", {
    clipPath: "inset(0 0 100% 0)",
    stagger: 0.1,
    scrollTrigger: { trigger: "table", start: "top 85%", once: true },
  });
  const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh());
  document
    .querySelectorAll("details")
    .forEach((el) => el.addEventListener("toggle", refresh));
  return () =>
    document
      .querySelectorAll("details")
      .forEach((el) => el.removeEventListener("toggle", refresh));
});
media.add(
  "(prefers-reduced-motion:no-preference) and (min-width:900px) and (min-height:700px)",
  method,
);
media.add("(prefers-reduced-motion:no-preference) and (pointer:fine)", () => {
  const cleanup = smooth();
  const stop = services();
  return () => {
    cleanup();
    stop();
  };
});
media.add(
  "(prefers-reduced-motion:no-preference) and (pointer:fine) and (min-width:1024px)",
  () => {
    manifesto();
    work();
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  },
);
media.add("(pointer:fine) and (prefers-reduced-motion:no-preference)", () => {
  const dot = document.createElement("div");
  dot.className = "pointer";
  dot.setAttribute("aria-hidden", "true");
  function move(e: PointerEvent) {
    if (!dot.isConnected) document.body.append(dot);
    const view = (e.target as Element).closest("#trabalhos summary");
    const action = (e.target as Element).closest<HTMLElement>("[data-cursor-label]");
    dot.classList.toggle("view", !!view || !!action);
    const label = view
      ? view.parentElement?.hasAttribute("open")
        ? "Fechar"
        : "Ver"
      : action?.dataset.cursorLabel ?? "";
    if (dot.textContent !== label) dot.textContent = label;
    dot.style.translate = e.clientX - 36 + "px " + (e.clientY - 36) + "px";
  }
  const leave = () => dot.remove();
  document.addEventListener("pointermove", move);
  document.addEventListener("pointerleave", leave);
  return () => {
    leave();
    document.removeEventListener("pointermove", move);
    document.removeEventListener("pointerleave", leave);
  };
});
