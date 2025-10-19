"use client";
import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@/components/ui/timeline";
import { Separator } from "@/components/ui/separator";
import { ActionButton } from "./general-components/ActionButton";
import { ThumbsUp } from "lucide-react";
import { MdThumbUp } from "react-icons/md";
import { FaCamera, FaFileCode, FaMessage, FaRegMessage } from "react-icons/fa6";
import { RiShareForwardLine } from "@remixicon/react";
import { IoArrowRedoSharp } from "react-icons/io5";
import PostDialoges from "./floating-components/PostDialoges";
import { useState } from "react";
import { CURRENT_DIALOGE } from "@/constatnts";
import TextareaAutosize from "react-textarea-autosize";
import { TbMathIntegralX } from "react-icons/tb";

const items = [
  {
    id: 1,
    date: "15 minutes ago",
    title: "Hannah Kandell",
    action: "opened a new issue",
    description:
      "I'm having trouble with the new component library. It's not rendering properly.",
    image: "/avatar-40-01.jpg",
  },
  {
    id: 2,
    date: "10 minutes ago",
    title: "Chris Tompson",
    action: "commented on",
    description:
      "Hey Hannah, I'm having trouble with the new component library. It's not rendering properly.",
    image: "/avatar-40-02.jpg",
  },
  {
    id: 3,
    date: "5 minutes ago",
    title: "Emma Davis",
    action: "assigned you to",
    description:
      "The new component library is not rendering properly. Can you take a look?",
    image: "/avatar-40-03.jpg",
  },
  {
    id: 4,
    date: "2 minutes ago",
    title: "Alex Morgan",
    action: "closed the issue",
    description: "The issue has been fixed. Please review the changes.",
    image: "/avatar-40-05.jpg",
  },
];

export default function CommentComponent() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <PostDialoges
        open={open}
        setOpen={setOpen}
        currentDialoge={CURRENT_DIALOGE}
      />

      <Timeline>
        {items.map((item) => (
          <TimelineItem
            key={item.id}
            step={item.id}
            className="group-data-[orientation=vertical]/timeline:ms-10 px-2 group-data-[orientation=vertical]/timeline:not-last:pb-8"
          >
            <TimelineHeader>
              <TimelineSeparator className="group-data-[orientation=vertical]/timeline:-left-7 group-data-[orientation=vertical]/timeline:h-[calc(100%-1.5rem-0.25rem)] group-data-[orientation=vertical]/timeline:translate-y-6.5" />
              <TimelineTitle className="mt-0.5">
                {item.title}{" "}
                <span className="text-muted-foreground text-sm font-normal">
                  {item.action}
                </span>
              </TimelineTitle>
              <TimelineIndicator className="bg-primary/10 group-data-completed/timeline-item:bg-primary group-data-completed/timeline-item:text-primary-foreground flex size-6 items-center justify-center border-none group-data-[orientation=vertical]/timeline:-left-7">
                <img
                  src={item.image}
                  alt={item.title}
                  className="size-6 rounded-full"
                />
              </TimelineIndicator>
            </TimelineHeader>
            <TimelineContent className="text-foreground mt-2 rounded-lg border px-4 py-3">
              {item.description}
              <TimelineDate className="mt-1 mb-0">{item.date}</TimelineDate>
            </TimelineContent>
            <div>yo bro</div>
          </TimelineItem>
        ))}
      </Timeline>
      <div className="mb-20 px-2 w-full">
        <span></span>
        <div className="w-full flex gap-2">
          <span className="flex items-center justify-center gap-4">
            <button>
              <FaCamera className="text-white opacity-75" />
            </button>
          </span>
          <TextareaAutosize
            minRows={1}
            className="w-full rounded-full py-2 bg-card"
          />

          <span className="flex gap-2">
            <button>
              <FaFileCode className="text-white opacity-75" />
            </button>
            <button>
              <TbMathIntegralX className="text-white opacity-75" />
            </button>
          </span>
        </div>
      </div>
    </>
  );
}
