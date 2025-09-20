"use client";
import { Service } from "@/data";
import { FlipCard } from "../FlipCard";

function ServiceFlipCard() {
  return (
    <FlipCard width="50vw" height="10vh">
      <FlipCard.Front>
        <div className="bg-red-600 p-10 ">teste</div>
      </FlipCard.Front>
      <FlipCard.Back>
        <div className="bg-blue-600 p-10">teste b</div>
      </FlipCard.Back>
    </FlipCard>
  );
}

export default ServiceFlipCard;
