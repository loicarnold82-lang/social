import { Heart, MessageCircle, Share, Bookmark, MoreHorizontal, Award } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { useState } from "react";

interface PostProps {
  author: {
    name: string;
    avatar?: string;
    title: string;
    verified?: boolean;
  };
  content: string;
  subject?: string;
  tags?: string[];
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  hasLaTeX?: boolean;
}

export const Post = ({ 
  author, 
  content, 
  subject, 
  tags = [], 
  timestamp, 
  likes, 
  comments, 
  shares,
  hasLaTeX = false 
}: PostProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  // Render LaTeX content (simplified for demo)
  const renderContent = (text: string) => {
    if (hasLaTeX) {
      // This would normally use katex to render LaTeX
      return (
        <div className="prose prose-invert max-w-none">
          <p className="text-learning-text-primary mb-4">{text}</p>
          {/* Example LaTeX rendering */}
          <div className="bg-learning-sidebar p-4 rounded-lg border border-learning-border my-4">
            <div className="text-learning-text-primary font-mono text-center text-lg">
              x = <span className="text-learning-accent">(-b ± √(b² - 4ac))</span> / 2a
            </div>
          </div>
        </div>
      );
    }
    return <p className="text-learning-text-primary">{text}</p>;
  };

  return (
    <Card className="bg-learning-post-bg border-learning-border hover:border-learning-accent/50 transition-colors">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src={author.avatar || "/placeholder.svg"} />
              <AvatarFallback className="bg-learning-accent text-white">
                {author.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-learning-text-primary">{author.name}</h3>
                {author.verified && (
                  <Award className="w-4 h-4 text-learning-accent" />
                )}
              </div>
              <p className="text-sm text-learning-text-secondary">{author.title}</p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-learning-text-secondary">{timestamp}</span>
                {subject && (
                  <Badge variant="secondary" className="bg-learning-accent/20 text-learning-accent text-xs">
                    {subject}
                  </Badge>
                )}
              </div>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="text-learning-text-secondary">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {renderContent(content)}
        
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <Badge 
                key={index} 
                variant="outline" 
                className="border-learning-accent/30 text-learning-accent hover:bg-learning-accent/10 cursor-pointer"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-3 border-t border-learning-border">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-6">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleLike}
              className={`flex items-center gap-2 ${
                isLiked ? 'text-red-500 hover:text-red-600' : 'text-learning-text-secondary hover:text-learning-accent'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              <span className="text-sm">{likeCount}</span>
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex items-center gap-2 text-learning-text-secondary hover:text-learning-accent"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm">{comments}</span>
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex items-center gap-2 text-learning-text-secondary hover:text-learning-accent"
            >
              <Share className="w-4 h-4" />
              <span className="text-sm">{shares}</span>
            </Button>
          </div>
          
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setIsBookmarked(!isBookmarked)}
            className={`${
              isBookmarked ? 'text-learning-accent' : 'text-learning-text-secondary hover:text-learning-accent'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};