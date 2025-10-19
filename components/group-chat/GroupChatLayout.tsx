import { GroupChatSidebar } from "./GroupChatSidebar";
import { GroupChatMain } from "./GroupChatMain";

export const GroupChatLayout = () => {
  return (
    <div className="dark h-screen overflow-hidden codezone-bg">
      <div className="flex h-full">
       
        <GroupChatMain />
      </div>
    </div>
  );
};