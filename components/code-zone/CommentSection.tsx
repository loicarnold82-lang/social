import { useState } from "react";
import { Comment, CommentData } from "./Comment";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle } from "lucide-react";

interface CommentSectionProps {
  postId: string;
  initialComments?: CommentData[];
  showComments : boolean,
   setShowComments:(p:boolean) => void
}

// Fake data for comments with French content like the reference
const generateFakeComments = (): CommentData[] => [
  {
    id: "c1",
    author: {
      name: "madatron96",
      avatar: "",
      verified: true
    },
    content: "Did he apologize by offering to sew the ear back on? Which he should do after destroying your property. Also, OP, I'm sorry but \"labubu phalloplasty\" is the funniest previously unsaid sentence I've heard in a LONG time.",
    timestamp: "il y a 2 j",
    votes: 8600,
    replies: [
      {
        id: "c1-r1",
        author: {
          name: "satanfan12",
          avatar: "",
        },
        content: "No he says it's just a plushy and it's \"not that deep\", and idk if i want it fixed either..... this is tainted",
        timestamp: "il y a 2 j",
        votes: 3800,
        replies: [
          {
            id: "c1-r1-r1",
            author: {
              name: "SlitheringFlower",
              avatar: "",
            },
            content: "I'm sorry, but he sounds awful.\n\nI'm a grown woman but I still have plushies I like and some that are very sentimental, like the teddy bear my dad gave me the day I was born.\n\nIf someone cut that bear's ear off, I'd be livid.\n\nEven if they didn't know the sentimentality, or if it's not sentimental, it's still yours. How would he feel if you broke something inanimate that's his? I bet he wouldn't say \"it's not that deep.\"",
            timestamp: "il y a 2 j",
            votes: 3400,
            replies: [
              {
                id: "c1-r1-r1-r1",
                author: {
                  name: "External-Challenge93",
                  avatar: "",
                },
                content: "This exactly! The dismissive attitude is what would really get to me.",
                timestamp: "il y a 2 j",
                votes: 1200
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "c2",
    author: {
      name: "Jordan_Taylor",
      avatar: "",
    },
    content: "NTA. Your boyfriend destroyed your property and then had the audacity to dismiss your feelings about it. This isn't about the monetary value - it's about respect.",
    timestamp: "il y a 3 j",
    votes: 2800,
    replies: [
      {
        id: "c2-r1",
        author: {
          name: "Emma_Wilson",
          avatar: "",
          verified: false
        },
        content: "Exactly! The fact that he thinks it's \"just a plushie\" shows he doesn't understand boundaries or respect for other people's belongings.",
        timestamp: "il y a 2 j",
        votes: 1600
      }
    ]
  },
  {
    id: "c3",
    author: {
      name: "David_Lee_FR",
      avatar: "",
    },
    content: "This is such a red flag behavior. Someone who destroys your things and then dismisses your feelings is not relationship material. You deserve better than this.",
    timestamp: "il y a 4 j",
    votes: 1500
  }
];

export const CommentSection = ({showComments, setShowComments, postId, initialComments }: CommentSectionProps) => {
  const [comments, setComments] = useState<CommentData[]>(initialComments || generateFakeComments());
  const [newComment, setNewComment] = useState("");

  const addComment = (content: string) => {
    const comment: CommentData = {
      id: `new-${Date.now()}`,
      author: {
        name: "You",
        avatar: "",
      },
      content,
      timestamp: "now",
      votes: 0
    };
    setComments([comment, ...comments]);
    setNewComment("");
  };

  const addReply = (parentId: string, content: string) => {
    const addReplyToComment = (commentList: CommentData[]): CommentData[] => {
      return commentList.map(comment => {
        if (comment.id === parentId) {
          const reply: CommentData = {
            id: `reply-${Date.now()}`,
            author: {
              name: "You",
              avatar: "",
            },
            content,
            timestamp: "now",
            votes: 0
          };
          return {
            ...comment,
            replies: [...(comment.replies || []), reply]
          };
        }
        if (comment.replies) {
          return {
            ...comment,
            replies: addReplyToComment(comment.replies)
          };
        }
        return comment;
      });
    };

    setComments(addReplyToComment(comments));
  };

  const totalComments = comments.reduce((total, comment) => {
    return total + 1 + (comment.replies?.length || 0) + 
           (comment.replies?.reduce((subTotal, reply) => subTotal + (reply.replies?.length || 0), 0) || 0);
  }, 0);

  return (
    <div className="space-y-4">
    

      {showComments && (
        <div className="space-y-4 border-t border-border pt-4">
          {/* Add new comment */}
          <div className="flex gap-3">
            <Avatar className="w-8 h-8 flex-shrink-0">
              <AvatarFallback className="bg-orange-500 text-black font-medium text-xs">
                You
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-2">
              <Textarea
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[60px] text-sm resize-none"
              />
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  onClick={() => addComment(newComment)}
                  disabled={!newComment.trim()}
                >
                  Comment
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setNewComment("")}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>

          {/* Comments list */}
          <div className="space-y-1">
            {comments.map((comment) => (
              <Comment
                key={comment.id}
                comment={comment}
                onReply={addReply}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};