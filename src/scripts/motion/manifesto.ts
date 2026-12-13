import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
export function manifesto() {
  const section = document.querySelector<HTMLElement>(
    "[data-motion=slot-manifesto]",
  )!;
  const split = SplitText.create("#manifesto", { type: "words" });
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "center center",
      end: "+=150%",
      scrub: true,
      pin: true,
      invalidateOnRefresh: true,
      refreshPriority: 2,
    },
  });
  tl.from(split.words, {
    opacity: 0.15,
    stagger: 0.1,
    duration: 0.25,
    ease: "none",
  });
  split.words.forEach((word, i) => {
    if (word.closest("b"))
      tl.to(
        word,
        { color: "var(--pink)", duration: 0.14, repeat: 1, yoyo: true },
        i * 0.1 + 0.1,
      );
  });
}
