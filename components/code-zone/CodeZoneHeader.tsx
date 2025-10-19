import { Search, ChevronRight, Filter, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const CodeZoneHeader = () => {
  return (
    <div className="border-b border-border p-4">
      {/* Search Bar */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 codezone-nav-item w-4 h-4" />
          <Input 
            placeholder="Search" 
            className="pl-10 bg-accent border-border text-foreground placeholder:codezone-nav-item h-9"
          />
        </div>
      </div>

      {/* New Post Button */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-lg font-medium text-foreground">New Post</span>
          <ChevronRight className="w-4 h-4 codezone-nav-item" />
        </div>
        <Button 
          size="sm"
          className="bg-orange-500 hover:bg-orange-600 text-black font-medium h-8"
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {/* Feed Tabs */}
      <div className="flex border-b border-border -mb-4">
        {["Following", "Featured", "Rising"].map((tab, index) => (
          <Button 
            key={tab}
            variant="ghost" 
            className={`px-4 py-2 rounded-none border-b-2 h-10 ${
              index === 0 
                ? "border-orange-500 text-orange-500" 
                : "border-transparent codezone-nav-item hover:text-foreground"
            }`}
          >
            {tab}
          </Button>
        ))}
      </div>
    </div>
  );
};