import TestimonialCard from "./TestimonialCard";
import { testimonials } from "@/data";
import Carousel from "./emblaCarousel/Carousel";
import AccentBar from "./AccentBar";

function Testimonials() {
  return (
    <section id="testimonials" className="pt-16 px-5 bg-bg-primary">
      <h2 className="text-2xl text-text-primary">O que nossos clientes dizem</h2>
      <AccentBar />
      <Carousel>
        {testimonials.map((testimonial) => (
          <TestimonialCard testimonial={testimonial} key={testimonial.clientName} />
        ))}
      </Carousel>
    </section>
  );
}

export default Testimonials;
