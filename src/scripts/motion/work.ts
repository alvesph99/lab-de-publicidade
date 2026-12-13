import { gsap } from "gsap";
export function work() {
  const rail = document.querySelector<HTMLElement>(".rail")!;
  if (rail.children.length < 2) return;
  const length = () => rail.scrollWidth - rail.clientWidth;
  gsap.set(rail, { scrollSnapType: "none" });
  gsap.to(rail, {
    scrollLeft: length,
    ease: "none",
    scrollTrigger: {
      trigger: "#trabalhos",
      start: "center center",
      pin: true,
      scrub: 1,
      end: () => "+=" + length(),
      invalidateOnRefresh: true,
      refreshPriority: 1,
    },
  });
}
