import { getGradeTestimonials } from "@/lib/grade-testimonials";
import { GradeTestimonialsClient } from "@/components/grade-testimonials-client";

export function GradeTestimonials({ compact = false }: { compact?: boolean }) {
  const testimonials = getGradeTestimonials();

  const programs = Array.from(
    new Set(testimonials.map((testimonial) => testimonial.program)),
  ).sort((a, b) => a.localeCompare(b, "id"));

  const periods = Array.from(
    new Set(testimonials.map((testimonial) => testimonial.period)),
  ).sort((a, b) => b.localeCompare(a, "id", { numeric: true }));

  return (
    <GradeTestimonialsClient
      compact={compact}
      testimonials={testimonials}
      programs={programs}
      periods={periods}
    />
  );
}
