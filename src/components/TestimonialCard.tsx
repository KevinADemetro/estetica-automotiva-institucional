import { Testimonial } from "@/data";

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const { message, photo, clientName } = testimonial;
  return (
    <div className="bg-bg-secondary p-6 rounded-xl shadow-md w-70 h-full">
      <p className="text-text-secondary italic">
        <span className="text-2xl">“</span>
        {message}
        <span className="text-2xl">”</span>
      </p>
      <div className="mt-4 flex items-center gap-3">
        <img
          src={photo}
          alt={clientName}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <h4 className="text-text-primary font-semibold">{clientName}</h4>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;
