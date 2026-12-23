"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";

/** Menghitung naik ke angka seperti "5.000+". Nilai akhir sudah ada di HTML. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    const element = ref.current;
    const target = Number(value.replace(/\D/g, ""));

    if (
      !element ||
      !inView ||
      !target ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const suffix = value.replace(/[\d.]/g, "");
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        element.textContent =
          Math.round(latest).toLocaleString("id-ID") + suffix;
      },
      onComplete: () => {
        element.textContent = value;
      },
    });

    return () => {
      controls.stop();
      element.textContent = value;
    };
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
