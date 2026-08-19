import {
  GradeTestimonialsClient,
} from "@/components/grade-testimonials-client";

import {
  getGradePrograms,
  getGradeTestimonials,
} from "@/lib/grade-testimonials";

export function GradeTestimonials({
  compact = false,
}: {
  compact?: boolean;
}) {
  const testimonials =
    getGradeTestimonials();

  const programs =
    getGradePrograms();

  return (
    <GradeTestimonialsClient
      compact={compact}
      testimonials={
        testimonials
      }
      programs={
        programs
      }
    />
  );
}