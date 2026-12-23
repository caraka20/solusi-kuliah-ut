import {
  GradeTestimonialsClient,
} from "@/components/grade-testimonials-client";

import {
  getGradePrograms,
  getGradeTestimonials,
} from "@/lib/grade-testimonials";

import {
  getGradePreviewTestimonials,
} from "@/lib/grade-preview-testimonials";

type GradeTestimonialsMode =
  | "proof"
  | "preview";

export function GradeTestimonials({
  mode = "proof",
}: {
  mode?: GradeTestimonialsMode;
}) {
  const testimonials =
    mode ===
    "preview"
      ? getGradePreviewTestimonials()
      : getGradeTestimonials();

  const programs =
    getGradePrograms();

  return (
    <GradeTestimonialsClient
      testimonials={
        testimonials
      }
      programs={
        programs
      }
    />
  );
}