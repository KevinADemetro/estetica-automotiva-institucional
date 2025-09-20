import TestimonialCard from "./TestimonialCard";
import { testimonials } from "@/data";
import Carousel from "../emblaCarousel/Carousel";
import AccentBar from "../AccentBar";
import SectionFade from "../SectionFade";

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-16 px-4 sm:px-6 md:px-12 bg-bg-primary relative"
    >
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-text-primary">
        O que nossos clientes dizem
      </h2>

      <AccentBar />

      <div className="overflow-hidden">
        <Carousel>
          {testimonials.map((testimonial) => (
            <div key={testimonial.clientName} className="px-2 sm:px-4">
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </Carousel>
      </div>

      <SectionFade type="secondary" />
    </section>
  );
}

export default Testimonials;
