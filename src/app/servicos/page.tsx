import ServiceFlipCard from "@/components/ServiceFlipCard";
import { services } from "@/data";

function page() {
  return (
    <div className="py-50 flex gap-3">
      {/* {services.map((service) => ( */}
      <ServiceFlipCard />
      <ServiceFlipCard />
      {/* <ServiceFlipCard /> */}
      {/* ))} */}
    </div>
  );
}

export default page;
