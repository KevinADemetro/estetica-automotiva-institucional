"use client";
import { Service } from "@/data";
import FlipCard from "./FlipCard";

function ServiceFlipCard() {
  return (
    <FlipCard width="50vw" height="10vh">
      <div className="card-front bg-red-600 p-10">teste</div>
      <div className="card-back bg-blue-600 p-10">teste b</div>
    </FlipCard>
  );
}

export default ServiceFlipCard;
