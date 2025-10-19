import { Bot, User, ExternalLink, BookOpen, Quote, Code2, StickyNote, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { AiChatMessage, MessageContent } from "./AiChatInterface";

interface AiMessageProps {
  message: AiChatMessage;
}

interface ContentRendererProps {
  content: MessageContent;
}

const ContentRenderer = ({ content }: ContentRendererProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  switch (content.type) {
    case 'text':
      return (
        <div className="text-foreground leading-relaxed whitespace-pre-wrap">
          {content.content}
        </div>
      );

    case 'note':
      return (
        <div className="bg-codezone-card border border-codezone-border rounded-lg p-4 my-3">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
              <StickyNote className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1">
              {content.metadata?.title && (
                <h4 className="font-medium text-foreground mb-2">{content.metadata.title}</h4>
              )}
              <div className="text-foreground leading-relaxed">
                {content.content}
              </div>
              {content.metadata?.tags && (
                <div className="flex flex-wrap gap-1 mt-3">
                  {content.metadata.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      );

    case 'link':
      return (
        <div className="bg-codezone-card border border-codezone-border rounded-lg p-4 my-3 hover:bg-codezone-hover transition-colors">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
              <ExternalLink className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <a 
                href={content.metadata?.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block hover:underline"
              >
                <h4 className="font-medium text-primary truncate">{content.content}</h4>
                {content.metadata?.description && (
                  <p className="text-codezone-muted text-sm mt-1 line-clamp-2">
                    {content.metadata.description}
                  </p>
                )}
                {content.metadata?.url && (
                  <p className="text-xs text-codezone-muted mt-2 truncate">
                    {content.metadata.url}
                  </p>
                )}
              </a>
            </div>
          </div>
        </div>
      );

    case 'reference':
      return (
        <div className="bg-codezone-card border-l-4 border-l-primary bg-primary/5 rounded-r-lg p-4 my-3">
          <div className="flex items-start space-x-3">
            <Quote className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <div className="flex-1">
              <blockquote className="text-foreground italic leading-relaxed">
                {content.content}
              </blockquote>
              {(content.metadata?.source || content.metadata?.title) && (
                <div className="mt-3 text-sm text-codezone-muted">
                  {content.metadata?.title && (
                    <cite className="font-medium">{content.metadata.title}</cite>
                  )}
                  {content.metadata?.source && (
                    <span className="ml-2">— {content.metadata.source}</span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      );

    case 'code':
      return (
        <div className="bg-codezone-card border border-codezone-border rounded-lg my-3 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 border-b border-codezone-border bg-codezone-bg">
            <div className="flex items-center space-x-2">
              <Code2 className="w-4 h-4 text-codezone-accent" />
              {content.metadata?.title && (
                <span className="text-sm font-medium text-foreground">
                  {content.metadata.title}
                </span>
              )}
              {content.metadata?.language && (
                <Badge variant="outline" className="text-xs">
                  {content.metadata.language}
                </Badge>
              )}
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-6 w-6 p-0 hover:bg-codezone-hover"
              onClick={() => handleCopy(content.content)}
            >
              {copied ? (
                <Check className="w-3 h-3 text-green-500" />
              ) : (
                <Copy className="w-3 h-3 text-codezone-nav-item" />
              )}
            </Button>
          </div>
          <div className="p-4 overflow-x-auto">
            <pre className="text-sm font-mono text-foreground leading-relaxed">
              <code>{content.content}</code>
            </pre>
          </div>
        </div>
      );

    case 'image':
      return (
        <div className="bg-codezone-card border border-codezone-border rounded-lg p-4 my-3">
          <img 
            src={content.content} 
            alt={content.metadata?.title || "Shared image"}
            className="max-w-full h-auto rounded-lg"
          />
          {content.metadata?.title && (
            <p className="text-sm text-codezone-muted mt-2">{content.metadata.title}</p>
          )}
        </div>
      );

    default:
      return (
        <div className="text-foreground leading-relaxed">
          {content.content}
        </div>
      );
  }
};

export const AiMessage = ({ message }: AiMessageProps) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
        isUser 
          ? 'bg-codezone-card border border-codezone-border' 
          : 'bg-gradient-to-br from-primary to-codezone-accent'
      }`}>
        {isUser ? (
          <User className="w-4 h-4 text-foreground" />
        ) : (
          <Bot className="w-4 h-4 text-primary-foreground" />
        )}
      </div>

      {/* Message Content */}
      <div className={`flex-1 max-w-3xl ${isUser ? 'flex flex-col items-end' : ''}`}>
        <div className={`${
          isUser 
            ? 'bg-primary text-primary-foreground rounded-2xl rounded-br-md px-4 py-3' 
            : 'space-y-2'
        }`}>
          {message.contents.map((content, index) => (
            <div key={index} className={isUser && message.contents.length === 1 && content.type === 'text' ? '' : 'mb-2 last:mb-0'}>
              {isUser && content.type === 'text' ? (
                <div className="leading-relaxed">{content.content}</div>
              ) : (
                <ContentRenderer content={content} />
              )}
            </div>
          ))}
        </div>
        
        {/* Timestamp */}
        <div className={`text-xs text-codezone-muted mt-1 ${isUser ? 'text-right' : ''}`}>
          {message.timestamp}
        </div>
      </div>
    </div>
  );
};