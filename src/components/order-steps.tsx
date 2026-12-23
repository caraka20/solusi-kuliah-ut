"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

type OrderStep = {
  title: string;
  description: string;
};

/** Garis penghubung terisi mengikuti posisi gulir. */
export function OrderSteps({ steps }: { steps: readonly OrderStep[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <ol
      ref={ref}
      className="relative mt-12 grid gap-10 lg:grid-cols-4 lg:gap-8"
    >
      <li
        aria-hidden="true"
        className="absolute bottom-24 left-7 top-7 w-1 -translate-x-1/2 bg-slate-200 lg:hidden"
      >
        <motion.span
          style={{ scaleY: progress }}
          className="block h-full w-full origin-top bg-navy"
        />
      </li>
      <li
        aria-hidden="true"
        className="absolute left-7 right-[22%] top-7 hidden h-1 -translate-y-1/2 bg-slate-200 lg:block"
      >
        <motion.span
          style={{ scaleX: progress }}
          className="block h-full w-full origin-left bg-navy"
        />
      </li>
      {steps.map((step, index) => (
        <li key={step.title} className="relative flex gap-5 lg:block">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-navy text-2xl font-extrabold text-white">
            {index + 1}
          </span>
          <div className="lg:mt-5">
            <h3 className="text-xl font-extrabold tracking-tight">
              {step.title}
            </h3>
            <p className="mt-2 leading-7 text-slate-600">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
