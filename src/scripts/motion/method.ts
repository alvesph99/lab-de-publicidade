import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export function method() {
  const number = document.querySelector(".mask b")!;
  const show = (i: number) => {
    number.textContent = "0" + (i + 1);
    gsap.fromTo(
      number,
      { yPercent: 100 },
      { yPercent: 0, duration: 0.55, ease: "power4.out", overwrite: true },
    );
  };
  document.querySelectorAll(".steps article").forEach((trigger, i) => {
    ScrollTrigger.create({
      trigger,
      start: "top center",
      end: "bottom center",
      onEnter: () => show(i),
      onEnterBack: () => show(i),
    });
  });
  gsap.from(".steps i", {
    scaleY: 0,
    ease: "none",
    scrollTrigger: {
      trigger: ".steps",
      start: "top center",
      end: "bottom center",
      scrub: true,
    },
  });
}
