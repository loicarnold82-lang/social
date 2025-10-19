"use client";
import UserAvatar from "@/components/general-components/Avatar";
import CustomeButton from "@/components/general-components/CustomeButton";
import { ArrowDown01Icon, MessageCircle, School } from "lucide-react";
import React from "react";
import { FaPeopleGroup } from "react-icons/fa6";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useIsMobile } from "@/hooks/use-mobile";

const MobileHeader = () => {
  const user = {
    name: "Atuchwi Brandon ",
    schooledAt: ["UBa", "FMSB Bamenda"],
    workedAt: ["facebook", "whatsapp"],
    followedBy: [],
  };
  return (
    <div className="w-full space-y-4 px-2  h-auto">
      {/********* profile picture********* */}
      <section className="flex w-full">
        <div className="w-1/3">
          <UserAvatar isActive={false} styles="w-28 h-28" />
        </div>

        <div className="flex flex-1 items-center justify-around">
          <span className="flex items-center justify-center flex-col gap-2">
            <h1 className="text-lg font-bold">307</h1>
            <p className="text-sm font-light">posts</p>
          </span>

          <span className="flex items-center justify-center flex-col gap-2">
            <h1 className="text-lg font-bold">808</h1>
            <p className="text-sm font-light">Followers</p>
          </span>

          <span className="flex items-center justify-center flex-col gap-2">
            <h1 className="text-lg font-bold">540</h1>
            <p className="text-sm font-light">Following</p>
          </span>
        </div>
      </section>

      {/********* users info********* */}
      <section className="space-y-2">
        <h1 className=" text-lg font-bold text-white/90">{user.name} </h1>
        <h1 className=" flex gap-1 text-sm font-light text-white/90">
          <p className="font-medium">SchooledAt </p>
          {user.schooledAt.map((school, i) => (
            <p key={i}>{school}</p>
          ))}
        </h1>
        <h1 className=" flex gap-1 text-sm font-light text-white/90">
          <p className="font-medium">workedAt </p>
          {user.workedAt.map((school, i) => (
            <p key={i}>{school}</p>
          ))}
        </h1>
        <div className="flex gap-2 items-center ">
          <h1>followed by </h1>
          <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage src="https://github.com/leerob.png" alt="@leerob" />
              <AvatarFallback>LR</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
              />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </section>
      {/********* actions********* */}
      <section className="flex gap-2 items-center ">
        <CustomeButton
          icon={<FaPeopleGroup className="w-6 h-6" />}
          text="Follow"
          type="button"
          customeStyle="bg-aora100/70 flex-1"
          variant="secondary"
          action={() => {}}
        />
        <CustomeButton
          icon={<MessageCircle />}
          text="Message"
          customeStyle=" flex-1"
          type="button"
          variant="secondary"
          action={() => {}}
        />
        <CustomeButton
          text=""
          icon={<ArrowDown01Icon />}
          type="button"
          variant="secondary"
          action={() => {}}
        />
      </section>
      {/********* friends********* */}
      <section></section>
    </div>
  );
};

const DesktopHeader = () => {
  const user = {
    name: "Atuchwi Brandon ",
    schooledAt: ["UBa", "FMSB Bamenda"],
    workedAt: ["facebook", "whatsapp"],
    followedBy: [],
  };
  return (
    <div className="w-full space-y-4 px-2  h-auto">
      {/********* profile picture********* */}
      <section className="flex w-full">
        <div className="w-1/3">
          <UserAvatar isActive={false} styles="w-36 h-36" />
        </div>

        <section className="space-y-3 flex flex-col-reverse w-full ">
          <section className="flex gap-2 items-center ">
            <CustomeButton
              icon={<FaPeopleGroup className="w-6 h-6" />}
              text="Follow"
              type="button"
              customeStyle="bg-aora100/70 flex-1"
              variant="secondary"
              action={() => {}}
            />
            <CustomeButton
              icon={<MessageCircle />}
              text="Message"
              customeStyle=" flex-1"
              type="button"
              variant="secondary"
              action={() => {}}
            />
            <CustomeButton
              text=""
              icon={<ArrowDown01Icon />}
              type="button"
              variant="secondary"
              action={() => {}}
            />
          </section>
          <div className="flex flex-1 items-center justify-between">
            <span className="flex items-center justify-center flex-col gap-2">
              <h1 className="text-lg font-bold">307</h1>
              <p className="text-sm font-light">posts</p>
            </span>

            <span className="flex items-center justify-center flex-col gap-2">
              <h1 className="text-lg font-bold">808</h1>
              <p className="text-sm font-light">Followers</p>
            </span>

            <span className="flex items-center justify-center flex-col gap-2">
              <h1 className="text-lg font-bold">540</h1>
              <p className="text-sm font-light">Following</p>
            </span>
          </div>
           {/********* users info********* */}
      <section className="space-y-2">
        <h1 className=" text-lg font-bold text-white/90">{user.name} </h1>
        <h1 className=" flex gap-1 text-sm font-light text-white/90">
          <p className="font-medium">SchooledAt </p>
          {user.schooledAt.map((school, i) => (
            <p key={i}>{school}</p>
          ))}
        </h1>
        <h1 className=" flex gap-1 text-sm font-light text-white/90">
          <p className="font-medium">workedAt </p>
          {user.workedAt.map((school, i) => (
            <p key={i}>{school}</p>
          ))}
        </h1>
        <div className="flex gap-2 items-center ">
          <h1>followed by </h1>
          <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage src="https://github.com/leerob.png" alt="@leerob" />
              <AvatarFallback>LR</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
              />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </section>
        </section>
      </section>

     
      {/********* actions********* */}

      {/********* friends********* */}
      <section></section>
    </div>
  );
};

const ProfileHeader = () => {
  const isMobile = useIsMobile();
  return isMobile ? <MobileHeader /> : <DesktopHeader />;
};

export default ProfileHeader;
