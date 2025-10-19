import { Home, Users, MessageCircle, Bookmark, MoreHorizontal, Bell, Settings, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

export const CodeZoneSidebar = () => {
  const navItems = [
    { icon: Home, label: "My Feed", active: true, href: "/" },
    { icon: Users, label: "Groups", href: "/chat" },
    { icon: MessageCircle, label: "Messages", badge: 3, href: "/chat" },
    { icon: Bookmark, label: "Bookmarks", href: "/" },
    { icon: MoreHorizontal, label: "More", href: "/" },
  ];

  return (
    <div className="w-64 codezone-bg border-r border-border flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-2 p-4">
        <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-lg flex items-center justify-center">
          <Code2 className="w-4 h-4 text-black" />
        </div>
        <span className="font-bold text-lg text-foreground">code.zone</span>
      </div>

      {/* Navigation */}
      <nav className="px-4 space-y-1 flex-1">
        {navItems.map((item, index) => (
          <Link key={index} to={item.href}>
            <Button
              variant="ghost"
              className={`w-full justify-start h-10 px-3 ${
                item.active
                  ? "bg-accent codezone-nav-active font-medium"
                  : "codezone-nav-item hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              <item.icon className="w-5 h-5 mr-3" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <Badge className="bg-orange-500 text-black text-xs px-1.5 py-0.5 h-5 min-w-5">
                  {item.badge}
                </Badge>
              )}
            </Button>
          </Link>
        ))}
      </nav>

      {/* Bottom Navigation */}
      <div className="px-4 space-y-1 border-t border-border pt-4">
        <Button
          variant="ghost"
          className="w-full justify-start h-10 px-3 codezone-nav-item hover:bg-accent hover:text-accent-foreground"
        >
          <Bell className="w-5 h-5 mr-3" />
          Notifications
          <Badge className="bg-orange-500 text-black text-xs px-1.5 py-0.5 h-5 min-w-5 ml-auto">
            2
          </Badge>
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start h-10 px-3 codezone-nav-item hover:bg-accent hover:text-accent-foreground"
        >
          <Settings className="w-5 h-5 mr-3" />
          Settings
        </Button>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <AvatarImage src="/placeholder.svg" />
            <AvatarFallback className="bg-orange-500 text-black text-sm font-medium">RJ</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">Robert J.</p>
          </div>
        </div>
      </div>
    </div>
  );
};