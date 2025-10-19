"use client"
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
import { useEffect } from "react";

interface pageProps {
  params: {
    slug: string;
  };
}

import { useCurrentEditor } from "@tiptap/react"


const page = async ({ params }: pageProps) => {



  return (
    <section className="flex flex-col bg-black w-full items-center py-5 justify-center  gap-6">
      <div className="flex w-2/3 flex-col max-md:w-full items-center justify-center  gap-6">
        {/* heading */}
        <div className="border-b border-gray-200 pb-5">
          <div className="-ml-2 -mt-2 flex flex-wrap items-baseline">
            <h3 className="ml-2 mt-2 text-base font-semibold leading-6 text-gray-900">
              Create Post
            </h3>
            <p className="ml-2 mt-1 truncate text-sm text-gray-500">
              in r/{params.slug}
            </p>
          </div>
        </div>

        {/* form */}
      <div className="max-h-screen min-h-[400px] bg-card overflow-auto">
        <SimpleEditor isPost={false} />
      </div>
        

       
      </div>
    </section>
  );
};

export default page;
