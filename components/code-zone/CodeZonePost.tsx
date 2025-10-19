"use client";

import {
  Heart,
  MessageCircle,
  Share,
  Bookmark,
  MoreHorizontal,
  ArrowUp,
  ArrowDown,
  Eye,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { useState } from "react";
import { CommentSection } from "./CommentSection";

interface CodeZonePostProps {
  author: {
    name: string;
    avatar?: string;
    title?: string;
    verified?: boolean;
  };
  content: string;
  code?: string;
  timestamp: string;
  votes: number;
  comments: number;
  views?: string;
  tags?: string[];
  language?: string;
}

export const CodeZonePost = ({
  author,
  content,
  code,
  timestamp,
  votes,
  comments,
  views,
  tags = [],
  language = "typescript",
}: CodeZonePostProps) => {
  const [voteCount, setVoteCount] = useState(votes);
  const [userVote, setUserVote] = useState<"up" | "down" | null>(null);

  const handleVote = (type: "up" | "down") => {
    if (userVote === type) {
      // Remove vote
      setVoteCount(type === "up" ? voteCount - 1 : voteCount + 1);
      setUserVote(null);
    } else if (userVote === null) {
      // Add vote
      setVoteCount(type === "up" ? voteCount + 1 : voteCount - 1);
      setUserVote(type);
    } else {
      // Change vote
      setVoteCount(type === "up" ? voteCount + 2 : voteCount - 2);
      setUserVote(type);
    }
  };

  const totalComments = 6;
  const [showComments, setShowComments] = useState(true);

  return (
    <Card className="codezone-card border-border">
      <CardHeader className="p-4 pb-2">
        <div className="flex items-start gap-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src={author.avatar || "/placeholder.svg"} />
            <AvatarFallback className="bg-orange-500 text-black font-medium">
              {author.name
                .split(" ")
                .map((n) => n[0])
                .join("") || "U"}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="font-medium text-foreground text-sm">
                {author.name}
              </h3>
              {author.verified && (
                <Badge className="bg-orange-500 text-black text-xs px-1 py-0">
                  ✓
                </Badge>
              )}
            </div>
            <p className="text-xs codezone-nav-item">{timestamp}</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0 codezone-nav-item"
          >
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="px-4 py-2 space-y-3">
        <p className="text-sm text-foreground leading-relaxed">{content}</p>

        {code && (
          <div className="relative">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs codezone-nav-item">
                Loop through an tuple array type
              </span>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 text-xs codezone-nav-item"
              >
                📋
              </Button>
            </div>
            <pre className="codezone-card border border-border rounded-lg p-4 text-sm overflow-x-auto">
              <code className="text-foreground font-mono">{code}</code>
            </pre>
          </div>
        )}

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <Badge
                key={index}
                variant="outline"
                className="border-border codezone-nav-item hover:bg-accent cursor-pointer text-xs"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="px-4 py-3 border-t flex flex-col items-center justify-center border-border">
        <div className="flex  items-center justify-between w-full">
          <div className="flex items-center gap-4">
            {/* Vote buttons */}
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleVote("up")}
                className={`h-6 w-6 p-0 ${
                  userVote === "up"
                    ? "text-orange-500"
                    : "codezone-nav-item hover:text-foreground"
                }`}
              >
                <ArrowUp className="w-4 h-4" />
              </Button>
              <span className="text-xs font-medium text-foreground min-w-6 text-center">
                {voteCount}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleVote("down")}
                className={`h-6 w-6 p-0 ${
                  userVote === "down"
                    ? "text-orange-500"
                    : "codezone-nav-item hover:text-foreground"
                }`}
              >
                <ArrowDown className="w-4 h-4" />
              </Button>
            </div>

            {views && (
              <div className="flex items-center gap-1">
                <Eye className="w-4 h-4 codezone-nav-item" />
                <span className="text-xs codezone-nav-item">{views}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0 codezone-nav-item hover:text-foreground"
            >
              <Share className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0 codezone-nav-item hover:text-foreground"
            >
              <Bookmark className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-2 text-sm codezone-nav-item hover:text-foreground"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{totalComments}</span>
            </Button>
          </div>
        </div>

        {/* Comment Section */}
        <div className="w-full mt-4 pt-4 ">
          <CommentSection
            showComments={showComments}
            setShowComments={setShowComments}
            postId={`post-${author.name}-${timestamp}`}
          />
        </div>
      </CardFooter>
    </Card>
  );
};
