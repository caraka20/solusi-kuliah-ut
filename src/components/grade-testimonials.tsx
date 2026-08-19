import {
  GradeTestimonialsClient,
} from "@/components/grade-testimonials-client";

import {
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
    Array.from(
      new Set(
        testimonials.map(
          (
            testimonial,
          ) =>
            testimonial.program,
        ),
      ),
    ).sort(
      (
        first,
        second,
      ) =>
        first.localeCompare(
          second,
          "id",
        ),
    );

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