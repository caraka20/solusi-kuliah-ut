"use client";

import {
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
  /** Kartu ikut miring mengikuti kursor. */
  tilt?: boolean;
};

const hiddenTransform = {
  up: "translateY(32px) scale(.985)",
  left: "translateX(32px)",
  right: "translateX(-32px)",
} as const;

/**
 * Memunculkan isi saat terlihat di layar.
 * Tanpa JavaScript isi tetap tampil lewat <noscript> di layout.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  tilt = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // Ambang nol agar elemen yang sangat tinggi di HP tetap muncul.
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (!card.current || event.pointerType !== "mouse") {
      return;
    }

    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;

    card.current.style.setProperty("--tilt-x", `${(-y * 7).toFixed(2)}deg`);
    card.current.style.setProperty("--tilt-y", `${(x * 9).toFixed(2)}deg`);
  }

  function handleLeave() {
    card.current?.style.setProperty("--tilt-x", "0deg");
    card.current?.style.setProperty("--tilt-y", "0deg");
  }

  const style: CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? "none" : hiddenTransform[direction],
    transition: `opacity 700ms ease ${delay}ms, transform 800ms cubic-bezier(.16,1,.3,1) ${delay}ms`,
  };

  return (
    <div
      ref={ref}
      data-reveal=""
      className={className}
      style={style}
      onPointerMove={tilt ? handleMove : undefined}
      onPointerLeave={tilt ? handleLeave : undefined}
    >
      {tilt ? (
        <div ref={card} className="tilt-card h-full">
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
}
