import Image from "next/image";
import React from "react";

const Loader = () => {
  return (
    <div className="flex items-center justify-center py-5 w-full">
      <Image
        src="/assets/icons/loader.svg"
        alt="loader"
        width={20}
        height={20}
        className="animate-spin"
      />
    </div>
  );
};

export default Loader;
