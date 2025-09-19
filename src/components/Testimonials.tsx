import TestimonialCard from "./TestimonialCard";
import { testimonials } from "@/data";
import Carousel from "./emblaCarousel/Carousel";
import AccentBar from "./AccentBar";
import SectionFade from "./SectionFade";

function Testimonials() {
  return (
    <section id="testimonials" className="py-16 px-5 bg-bg-primary relative">
      <h2 className="text-2xl text-text-primary">O que nossos clientes dizem</h2>
      <AccentBar />
      <Carousel>
        {testimonials.map((testimonial) => (
          <TestimonialCard testimonial={testimonial} key={testimonial.clientName} />
        ))}
      </Carousel>
      <SectionFade type="secondary" />
    </section>
  );
}

export default Testimonials;
