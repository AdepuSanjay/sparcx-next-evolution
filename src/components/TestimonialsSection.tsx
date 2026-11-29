import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

interface Testimonial {
  project: string;
  type: string;
  feedback: string;
}

const testimonials: Testimonial[] = [
  {
    project: "KalyanaShobha Matrimony",
    type: "Matrimony platform",
    feedback:
      "The matrimony platform has made profile management and the matchmaking process much more organized. The application offers a smooth experience and brings everything together in one place.",
  },
  {
    project: "Nagadhara Grand",
    type: "Security app",
    feedback:
      "The security application has helped us streamline our security operations and manage activities more efficiently. The overall solution is practical and easy to use.",
  },
  {
    project: "SwethCollections",
    type: "E-commerce",
    feedback:
      "The e-commerce platform provides a convenient shopping experience with a clean interface and organized product presentation. It has helped us establish our online presence.",
  },
  {
    project: "TKRCET Job Mela",
    type: "Job mela portal",
    feedback:
      "The Job Mela portal has simplified the process of managing recruitment activities, connecting students with opportunities and organizing placement-related information.",
  },
  {
    project: "AlgoDukaan",
    type: "Trading platform",
    feedback:
      "The platform provides an organized digital experience for trading-related activities. Its interface and functionality make navigating the platform straightforward.",
  },
  {
    project: "WellMed AI",
    type: "Medical coding application",
    feedback:
      "The medical coding application brings technology into an important healthcare workflow. It offers a structured approach to coding tasks and helps simplify the overall process.",
  },
  {
    project: "TKRCET Attendance",
    type: "Attendance portal",
    feedback:
      "The attendance portal provides a more organized way to manage and monitor student attendance. It makes attendance-related information easier to access and manage.",
  },
  {
    project: "JK Constructions",
    type: "Construction application",
    feedback:
      "The application provides a convenient digital solution for managing construction-related activities and information. The experience has made our operations more accessible and organized.",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="relative overflow-hidden border-y border-border/70 bg-muted/20 py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Client Experiences
          </div>
          <h2 className="mb-4 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            Trusted Solutions. <span className="text-primary">Real Impact.</span>
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            Every project is an opportunity to solve a real problem. Here's what our clients and project partners have to say about working with Sparcx.
          </p>
        </motion.div>

        <div className="testimonial-marquee relative mx-auto max-w-6xl" aria-label="Client testimonials">
          <div className="testimonial-marquee-track">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="testimonial-marquee-group"
                role="list"
                aria-hidden={copy === 1}
              >
                {testimonials.map((testimonial) => (
                  <Card
                    key={testimonial.project}
                    className="flex min-h-[300px] w-full flex-col justify-between rounded-lg border-border bg-card p-6 sm:min-h-[320px] sm:p-7"
                    role="listitem"
                  >
                    <p className="text-sm leading-7 text-foreground/85 sm:text-base">{testimonial.feedback}</p>
                    <div className="mt-7 border-t border-border pt-4">
                      <p className="text-sm font-semibold text-foreground">{testimonial.project}</p>
                      <p className="mt-1 text-xs font-medium text-muted-foreground">{testimonial.type}</p>
                    </div>
                  </Card>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
