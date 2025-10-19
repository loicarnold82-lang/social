"use client";

import React, { useState } from "react";
import { CameraIcon, Code2 } from "lucide-react";
import { FaCamera, FaCodeCommit, FaFileCode } from "react-icons/fa6";
import { IoAirplane, IoPaperPlaneSharp } from "react-icons/io5";
import { TbMathIntegralX, TbMathSymbols } from "react-icons/tb";
import { CURRENT_DIALOGE, CURRENT_DIALOGE_ENTRIES } from "@/constatnts";
import PostDialoges from "../floating-components/PostDialoges";
import LatexDrawer from "./lexical-post-drawer";
import { useIsMobile } from "@/hooks/use-mobile";

export const FeedPost = () => {
  const isMobile = useIsMobile();

  const [currentDialoge, setCurrentDialoge] = useState<keyof typeof CURRENT_DIALOGE>(CURRENT_DIALOGE.CODE);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<string[]>([]);

  const openCode = () => {
    setCurrentDialoge(CURRENT_DIALOGE.CODE);
    setOpen(true);
    setFormData(CURRENT_DIALOGE_ENTRIES.code);
  };

  const openPhotos = () => {
   // setCurrentDialoge(CURRENT_DIALOGE.PHOTOS);
    setOpen(true);
    setFormData(CURRENT_DIALOGE_ENTRIES.photos);
  };

  const openLatex = () => {
    setCurrentDialoge(CURRENT_DIALOGE.LATEX);
    setOpen(true);
    setFormData(CURRENT_DIALOGE_ENTRIES.latex);
  };

  return (
    <section className="h-[125px] border-[1px] border-gray-700 mb-10 rounded-lg flex flex-col ">
      {isMobile ? (
        <LatexDrawer open={open} setOpen={setOpen} />
      ) : (
        <PostDialoges
          open={open}
          setOpen={setOpen}
          currentDialoge={currentDialoge}
          formData={formData}
        />
      )}

      <div className=" rounded-tl-lg text-sm rounded-tr-lg bg-dark-300 text-white rounded-lg h-2/3 opacity-55 py-3 px-4 ">
        | Next Post
      </div>
      <div className="flex-1 rounded-bl-lg px-3 rounded-br-lg flex items-center justify-between bg-dark-400">
        <span className="flex items-center justify-center gap-4">
          <button onClick={() => openPhotos()}>
            <FaCamera className="text-white opacity-75" />
          </button>

          <button onClick={() => openCode()}>
            <FaFileCode className="text-white opacity-75" />
          </button>
          <button onClick={() => openLatex()}>
            <TbMathIntegralX className="text-white opacity-75" />
          </button>
        </span>

        <IoPaperPlaneSharp className="text-white opacity-50" />
      </div>
    </section>
  );
};
