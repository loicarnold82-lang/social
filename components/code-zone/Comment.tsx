import { ChevronUp, ChevronDown, MessageCircle, MoreHorizontal, Reply, Share, Bookmark, Gift } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { useTranslation } from "@/hooks/useTranslation";

export interface CommentData {
  id: string;
  author: {
    name: string;
    avatar?: string;
    verified?: boolean;
  };
  content: string;
  timestamp: string;
  votes: number;
  replies?: CommentData[];
}

interface CommentProps {
  comment: CommentData;
  level?: number;
  onReply?: (commentId: string, content: string) => void;
}

export const Comment = ({ comment, level = 0, onReply }: CommentProps) => {
  const { t } = useTranslation();
  const [userVote, setUserVote] = useState<'up' | 'down' | null>(null);
  const [voteCount, setVoteCount] = useState(comment.votes);
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyContent, setReplyContent] = useState("");

  const handleVote = (voteType: 'up' | 'down') => {
    if (userVote === voteType) {
      setUserVote(null);
      setVoteCount(voteType === 'up' ? voteCount - 1 : voteCount + 1);
    } else {
      const adjustment = userVote === null 
        ? (voteType === 'up' ? 1 : -1)
        : (voteType === 'up' ? 2 : -2);
      setUserVote(voteType);
      setVoteCount(voteCount + adjustment);
    }
  };

  const handleReply = () => {
    if (replyContent.trim() && onReply) {
      onReply(comment.id, replyContent);
      setReplyContent("");
      setShowReplyInput(false);
    }
  };

  const maxLevel = 8;
  const indentWidth = level * 24;

  return (
    <div className="relative">
      {/* Threading lines for nested comments */}
      {level > 0 && (
        <div 
          className="absolute top-0 bottom-0 w-0.5 bg-border"
          style={{ left: `${indentWidth - 12}px` }}
        />
      )}

      <div 
        className="flex gap-2 py-2 px-2 rounded-lg hover:bg-accent/50 transition-colors"
        style={{ marginLeft: level > 0 ? `${indentWidth}px` : '0' }}
      >
        {/* Author avatar */}
        <Avatar className="w-6 h-6 flex-shrink-0 mt-0.5">
          <AvatarImage src={comment.author.avatar || "/placeholder.svg"} />
          <AvatarFallback className="bg-primary text-primary-foreground text-xs">
            {comment.author.name.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>

        {/* Comment content */}
        <div className="flex-1 min-w-0">
          {/* Header with author info */}
          <div className="flex items-center gap-1 mb-1">
            <span className="font-medium text-sm text-primary hover:underline cursor-pointer">
              {comment.author.name}
            </span>
            
            {comment.author.verified && (
              <span className="text-xs bg-orange-500 text-black px-1.5 py-0.5 rounded font-medium">OP</span>
            )}
            
            <span className="text-xs text-muted-foreground">•</span>
            <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
            
            {/* Inline action buttons */}
            <span className="text-xs text-muted-foreground">•</span>
            <button className="text-xs text-muted-foreground hover:text-primary">
              Modifié il y a 2 j
            </button>
          </div>

          {/* Comment text */}
          <div className="text-sm text-foreground leading-relaxed mb-2 pr-4">
            {comment.content}
          </div>

          {/* Vote and action buttons */}
          <div className="flex items-center gap-3 text-xs">
            {/* Vote buttons */}
            <div className="flex items-center gap-1 bg-muted/30 rounded-full px-2 py-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleVote('up')}
                className={`h-5 w-5 p-0 hover:bg-accent ${
                  userVote === 'up' ? 'text-orange-500' : 'text-muted-foreground'
                }`}
              >
                <ChevronUp className="w-3 h-3" />
              </Button>
              
              <span className={`text-xs font-bold min-w-[20px] text-center ${
                userVote === 'up' ? 'text-orange-500' : 
                userVote === 'down' ? 'text-blue-500' : 
                'text-foreground'
              }`}>
                {voteCount >= 1000 ? `${(voteCount / 1000).toFixed(1)}k` : voteCount}
              </span>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleVote('down')}
                className={`h-5 w-5 p-0 hover:bg-accent ${
                  userVote === 'down' ? 'text-blue-500' : 'text-muted-foreground'
                }`}
              >
                <ChevronDown className="w-3 h-3" />
              </Button>
            </div>
            
            {/* Action buttons */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowReplyInput(!showReplyInput)}
              className="h-6 px-2 text-muted-foreground hover:text-foreground text-xs font-medium"
            >
              <Reply className="w-3 h-3 mr-1" />
              {t('comments.reply')}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="h-6 px-2 text-muted-foreground hover:text-foreground text-xs font-medium"
            >
              <Gift className="w-3 h-3 mr-1" />
              {t('comments.award')}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="h-6 px-2 text-muted-foreground hover:text-foreground text-xs font-medium"
            >
              <Share className="w-3 h-3 mr-1" />
              {t('comments.share')}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
            >
              <MoreHorizontal className="w-3 h-3" />
            </Button>
          </div>

          {/* Reply input */}
          {showReplyInput && (
            <div className="mt-3 p-3 bg-muted/20 rounded-lg space-y-2">
              <Textarea
                placeholder={t('comments.reply_to', { name: comment.author.name })}
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                className="min-h-[80px] text-sm resize-none bg-background"
              />
              <div className="flex gap-2">
                <Button size="sm" onClick={handleReply} disabled={!replyContent.trim()}>
                  {t('comments.post_reply')}
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => {
                    setShowReplyInput(false);
                    setReplyContent("");
                  }}
                >
                  {t('comments.cancel')}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Nested replies */}
      {comment.replies && comment.replies.length > 0 && level < maxLevel && (
        <div className="mt-1">
          {comment.replies.map((reply) => (
            <Comment
              key={reply.id}
              comment={reply}
              level={level + 1}
              onReply={onReply}
            />
          ))}
        </div>
      )}
    </div>
  );
};