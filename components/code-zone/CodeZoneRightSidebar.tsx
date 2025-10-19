import { X, TrendingUp, Hash, Users, MessageCircle, Calendar, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const CodeZoneRightSidebar = () => {
  const trendingTopics = [
    { tag: "linux", posts: "901" },
    { tag: "thonnyedit", posts: "734" },
    { tag: "dev", posts: "456" },
    { tag: "pythaga", posts: "389" },
    { tag: "python", posts: "234" },
    { tag: "reviews", posts: "198" }
  ];

  const officialChannels = [
    { name: "VS Code", verified: true, icon: "vscode" },
    { name: "React", verified: true, icon: "react" },
    { name: "ShadowUI", verified: false, icon: "shadow" },
    { name: "Chatbot", verified: true, icon: "chatbot" },
    { name: "Tailwind CSS", verified: true, icon: "tailwind" }
  ];

  const discussions = [
    { 
      title: "Why isn't React optimizations When State is Updated with the Same Value?",
      comments: 179
    },
    { 
      title: "Your Dev Goals for the Week of Nov 202",
      comments: 82
    }
  ];

  return (
    <div className="w-80 codezone-bg border-l border-border p-4 space-y-4 h-full overflow-y-auto">
      
      {/* Introducing Pro */}
      <Card className="codezone-card border-border">
        <CardHeader className="flex flex-row items-center justify-between p-4">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-orange-500" />
            <CardTitle className="text-base font-medium text-foreground">Introducing Pro</CardTitle>
          </div>
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0 codezone-nav-item">
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="px-4 pb-4 space-y-3">
          <p className="text-sm codezone-nav-item leading-relaxed">
            Boost your productivity with new premium features
          </p>
          <div className="flex gap-2">
            <Button className="bg-orange-500 hover:bg-orange-600 text-black font-medium px-4 py-2 h-8">
              Upgrade Now
            </Button>
            <Button variant="ghost" className="codezone-nav-item hover:bg-accent h-8">
              Explore
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Trending Topics */}
      <Card className="codezone-card border-border">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-base font-medium text-foreground">Trending Topics</CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4 space-y-2">
          {trendingTopics.map((topic, index) => (
            <div key={index} className="flex items-center justify-between py-1 hover:bg-accent rounded px-2 cursor-pointer">
              <div className="flex items-center gap-2">
                <Hash className="w-3 h-3 codezone-nav-item" />
                <span className="text-sm text-foreground">{topic.tag}</span>
              </div>
              <span className="text-xs codezone-nav-item">{topic.posts}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Official Channels */}
      <Card className="codezone-card border-border">
        <CardHeader className="p-4 pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-medium text-foreground">Official Channels</CardTitle>
            <Badge variant="outline" className="border-orange-500 text-orange-500 text-xs">
              ✓
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="px-4 pb-4 space-y-2">
          {officialChannels.map((channel, index) => (
            <div key={index} className="flex items-center justify-between py-1 hover:bg-accent rounded px-2 cursor-pointer">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-orange-500/20 flex items-center justify-center">
                  <div className="w-2 h-2 rounded bg-orange-500"></div>
                </div>
                <span className="text-sm text-foreground">{channel.name}</span>
              </div>
              <Button variant="ghost" size="sm" className="h-6 text-xs border border-border codezone-nav-item hover:bg-accent">
                Follow
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Top Discussions */}
      <Card className="codezone-card border-border">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-base font-medium text-foreground">Top Discussions this Week</CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4 space-y-3">
          {discussions.map((discussion, index) => (
            <div key={index} className="hover:bg-accent rounded p-2 cursor-pointer">
              <h4 className="text-sm text-foreground leading-relaxed mb-1">{discussion.title}</h4>
              <div className="flex items-center gap-1">
                <MessageCircle className="w-3 h-3 codezone-nav-item" />
                <span className="text-xs codezone-nav-item">{discussion.comments} comments</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};