"use client";

import Image from "next/image";

import { suggestedCommunity } from "@/constatnts";
import { PiMinusCircleFill, PiPlusCircleFill } from "react-icons/pi";
import { useState } from "react";

const CustomButton = ({ item }: { item: any }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <button
      className="flex w-full hover:bg-dark-500/30 rounded-md items-center justify-between p-2"
      onMouseOver={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      <div className="flex  items-center justify-center gap-2">
        <span className={`p-2 ${ isVisible && "bg-dark-500"} rounded-md `}>
          <Image height={17} width={17} src={item.icon} alt={item.name + 1} />
        </span>
        <p
          className={isVisible ? "text-sm text-white" : "text-sm text-white/75"}
        >
          {item.name}{" "}
        </p>
      </div>
      {isVisible ? (
        <div>
          {item.isFollowing ? (
            <div className="flex items-center justify-between gap-2">
              <PiPlusCircleFill className="w-3 h-3" />{" "}
              <p className="text-sm">unfollow</p>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between gap-2">
                <PiMinusCircleFill className="w-3 h-3" />{" "}
                <p className="text-sm"> follow</p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div/>
      )}
    </button>
  );
};

function RightSidebar() {
  return (
    <div className="w-full h-full">
      {/* /====================================> Trending Topics  */}
    
    </div>
  );
}

export default RightSidebar;
