import { Hash, Volume2, MessageSquare, HelpCircle, Book, Trophy, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

interface ChannelItem {
  name: string;
  icon: React.ComponentType<any>;
  hasNewMessages?: boolean;
  messageCount?: number;
}

interface ChannelCategory {
  title: string;
  channels: ChannelItem[];
}

const channelCategories: ChannelCategory[] = [
  {
    title: "Welcome",
    channels: [
      { name: "introductions", icon: Hash },
      { name: "announcements", icon: MessageSquare },
      { name: "rules", icon: Book },
    ],
  },
  {
    title: "Community", 
    channels: [
      { name: "general-chat", icon: Hash, hasNewMessages: true },
      { name: "study-groups", icon: Users },
      { name: "showcase", icon: Trophy, messageCount: 15 },
    ],
  },
  {
    title: "Ask for Help",
    channels: [
      { name: "math-help", icon: HelpCircle, messageCount: 50, hasNewMessages: true },
      { name: "physics-help", icon: HelpCircle },
      { name: "computer-science", icon: HelpCircle, messageCount: 25 },
    ],
  },
];

export const GroupChatSidebar = () => {
  return (
    <div className="w-60 h-full border-r border-border flex flex-col codezone-bg">
      {/* Server Header */}
      <div className="p-3 border-b border-border">
        <h2 className="font-semibold text-foreground">Study Community</h2>
        <p className="text-xs codezone-muted">Learning Together</p>
      </div>

      {/* Channel Categories */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          {channelCategories.map((category, categoryIndex) => (
            <div key={category.title} className="mb-6">
              <div className="flex items-center px-2 mb-1">
                <h3 className="text-xs font-semibold codezone-muted uppercase tracking-wide">
                  {category.title}
                </h3>
              </div>
              
              <div className="space-y-0.5">
                {category.channels.map((channel, index) => {
                  const IconComponent = channel.icon;
                  return (
                    <Button
                      key={channel.name}
                      variant="ghost"
                      className="w-full justify-start px-2 py-1 h-8 text-left hover:bg-codezone-hover"
                    >
                      <IconComponent className="w-4 h-4 mr-2 codezone-nav-item" />
                      <span className="text-sm codezone-nav-item"># {channel.name}</span>
                      {channel.messageCount && (
                        <span className="ml-auto bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full min-w-[1.25rem] h-5 flex items-center justify-center">
                          {channel.messageCount}
                        </span>
                      )}
                      {channel.hasNewMessages && !channel.messageCount && (
                        <div className="ml-auto w-2 h-2 bg-primary rounded-full"></div>
                      )}
                    </Button>
                  );
                })}
              </div>
              
              {categoryIndex < channelCategories.length - 1 && (
                <Separator className="mt-4 bg-border" />
              )}
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* User Panel */}
      <div className="p-3 border-t border-border">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-primary-foreground text-sm font-medium">U</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">Student</p>
            <p className="text-xs codezone-muted">Online</p>
          </div>
        </div>
      </div>
    </div>
  );
};