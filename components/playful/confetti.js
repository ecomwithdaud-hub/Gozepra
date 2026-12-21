"use client";

export function triggerConfettiBurst() {
  if (typeof window === "undefined") return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  const colors = ["#2563eb", "#38bdf8", "#10b981", "#f59e0b", "#ec4899"];
  const container = document.createElement("div");
  container.style.cssText =
    "position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden;";
  document.body.appendChild(container);

  for (let i = 0; i < 36; i++) {
    const piece = document.createElement("span");
    const size = 6 + Math.random() * 6;
    const left = 25 + Math.random() * 50;
    const dx = (Math.random() - 0.5) * 240;
    const dy = 180 + Math.random() * 260;
    piece.style.cssText = `position:absolute;top:40%;left:${left}%;width:${size}px;height:${size}px;background:${colors[i % colors.length]};border-radius:2px;transition:transform 950ms cubic-bezier(.2,.8,.3,1),opacity 950ms ease-out;`;
    container.appendChild(piece);
    requestAnimationFrame(() => {
      piece.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.random() * 540}deg)`;
      piece.style.opacity = "0";
    });
  }

  setTimeout(() => container.remove(), 1100);
}
