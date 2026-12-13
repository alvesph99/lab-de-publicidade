import { gsap } from "gsap";
export function services() {
  const area = document.querySelector<HTMLElement>(".services")!;
  const preview = area.querySelector<HTMLElement>(".preview")!;
  const x = gsap.quickTo(preview, "x", { duration: 0.35, ease: "power3.out" });
  const y = gsap.quickTo(preview, "y", { duration: 0.35, ease: "power3.out" });
  area.onpointermove = (e) => {
    const rect = area.getBoundingClientRect();
    preview.style.opacity = (e.target as Element).closest("summary")
      ? "1"
      : "0";
    x(Math.min(e.clientX - rect.left + 24, rect.width - 200));
    y(e.clientY - rect.top - 150);
  };
  area.onpointerleave = () => (preview.style.opacity = "0");
  return () => {
    area.onpointermove = area.onpointerleave = null;
    preview.style.opacity = "0";
  };
}
