import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export function method() {
  const section = document.querySelector<HTMLElement>("#metodo")!;
  const columns = section.querySelector<HTMLElement>(".columns")!;
  const number = section.querySelector(".mask b")!;
  const steps = section.querySelector<HTMLElement>(".steps")!;
  const cards = [...steps.querySelectorAll("article")];
  gsap.registerPlugin(ScrollTrigger);

  gsap.matchMedia().add(
    {
      enabled: "screen and (min-height: 560px) and (prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 900px)",
    },
    ({ conditions }) => {
      if (!conditions?.enabled) return;
      const pin = conditions.desktop ? columns : steps;
      const offset = conditions.desktop ? 112 : 84;
      section.setAttribute("data-method-pinned", "");
      if (pin.offsetHeight > window.innerHeight - offset - 12) {
        section.removeAttribute("data-method-pinned");
        return;
      }

      let current = 0;
      let animations: Animation[] = [];
      cards[current].setAttribute("data-current", "");
      const show = (index: number) => {
        if (index === current) return;
        animations.forEach((animation) => animation.cancel());
        cards[current].removeAttribute("data-current");
        current = index;
        cards[current].setAttribute("data-current", "");
        number.textContent = String(index + 1).padStart(2, "0");

        const items = cards[current].querySelectorAll(
          ":scope > h3, :scope > .step-image, :scope > p, .deliverables p, .deliverables li",
        );
        animations = [...items].map((item, order) =>
          item.animate(
            [
              { transform: "translateY(24px)", opacity: 0 },
              { transform: "translateY(0)", opacity: 1 },
            ],
            {
              duration: 460,
              delay: order * 75,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              fill: "backwards",
            },
          ),
        );
      };

      gsap.to(steps.querySelector(".progress i"), {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          pin: true,
          start: `top ${offset}px`,
          end: () => `+=${window.innerHeight * cards.length * 0.65}`,
          scrub: true,
          onUpdate: ({ progress }) => {
            show(Math.min(cards.length - 1, Math.floor(progress * cards.length)));
          },
        },
      });

      return () => {
        animations.forEach((animation) => animation.cancel());
        section.removeAttribute("data-method-pinned");
        cards[current].removeAttribute("data-current");
        number.textContent = "01";
      };
    },
  );
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}
