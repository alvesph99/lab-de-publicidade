import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function smooth() {
  const lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    anchors: { offset: -88 },
    prevent: (node) => node.closest("header.open,textarea") !== null,
  });
  lenis.on("scroll", ScrollTrigger.update);
  const update = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(update);
  return () => {
    gsap.ticker.remove(update);
    lenis.destroy();
  };
}
