import React from "react";
import ProfileHeader from "./_components/ProfileHeader";
import ProfileBody from "./_components/ProfileBody";

const Profile = () => {
  return (
    <div className="w-full flex flex-col items-center mt-20 min-h-screen">
      <div className=" w-2/3 max-md:w-full">
        <ProfileHeader />
      </div>
      
      <div className="w-1/2 px-5">
        
        <ProfileBody />
      </div>
      <div className=" h-full flex-1 bg-aora100"></div>
    </div>
  );
};

export default Profile;
