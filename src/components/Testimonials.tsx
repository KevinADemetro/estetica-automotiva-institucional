import TestimonialCard from "./TestimonialCard";
import { testimonials } from "@/data";
import Carousel from "./emblaCarousel/Carousel";

function Testimonials() {
  return (
    <section id="testimonials" className="py-16 px-5 bg-bg-primary">
      <h2 className="text-2xl text-text-primary font-bold mb-10 text-center">
        Testimonials
      </h2>
      <Carousel>
        {testimonials.map((testimonial) => (
          <TestimonialCard testimonial={testimonial} key={testimonial.clientName} />
        ))}
      </Carousel>
    </section>
  );
}

export default Testimonials;
