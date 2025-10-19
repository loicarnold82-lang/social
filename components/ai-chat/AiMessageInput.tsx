import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Send, 
  Plus, 
  StickyNote, 
  Link as LinkIcon, 
  Quote, 
  Code2, 
  Image as ImageIcon,
  X
} from "lucide-react";
import { MessageContent } from "./AiChatInterface";

interface AiMessageInputProps {
  onSendMessage?: (contents: MessageContent[]) => void;
}

type ContentType = 'text' | 'note' | 'link' | 'reference' | 'code' | 'image';

interface ContentDraft {
  id: string;
  type: ContentType;
  content: string;
  metadata?: {
    title?: string;
    description?: string;
    url?: string;
    language?: string;
    source?: string;
    tags?: string[];
  };
}

export const AiMessageInput = ({ onSendMessage }: AiMessageInputProps) => {
  const [message, setMessage] = useState("");
  const [contents, setContents] = useState<ContentDraft[]>([]);
  const [showAddMenu, setShowAddMenu] = useState(false);

  const addContent = (type: ContentType) => {
    const newContent: ContentDraft = {
      id: Date.now().toString(),
      type,
      content: "",
      metadata: type === 'code' ? { language: 'javascript' } : {}
    };
    
    setContents(prev => [...prev, newContent]);
    setShowAddMenu(false);
  };

  const updateContent = (id: string, updates: Partial<ContentDraft>) => {
    setContents(prev => prev.map(content => 
      content.id === id ? { ...content, ...updates } : content
    ));
  };

  const removeContent = (id: string) => {
    setContents(prev => prev.filter(content => content.id !== id));
  };

  const handleSend = () => {
    const messageContents: MessageContent[] = [];
    
    // Add main text message if present
    if (message.trim()) {
      messageContents.push({
        type: 'text',
        content: message.trim()
      });
    }
    
    // Add additional contents
    contents.forEach(content => {
      if (content.content.trim()) {
        messageContents.push({
          type: content.type,
          content: content.content.trim(),
          metadata: content.metadata
        });
      }
    });
    
    if (messageContents.length > 0 && onSendMessage) {
      onSendMessage(messageContents);
      setMessage("");
      setContents([]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && contents.length === 0) {
      e.preventDefault();
      handleSend();
    }
  };

  const contentTypeIcons = {
    note: StickyNote,
    link: LinkIcon,
    reference: Quote,
    code: Code2,
    image: ImageIcon
  };

  const contentTypeLabels = {
    note: "Note",
    link: "Link",
    reference: "Reference", 
    code: "Code",
    image: "Image"
  };

  return (
    <div className="p-4">
      <div className="bg-codezone-card rounded-lg border border-codezone-border">
        {/* Additional Contents */}
        {contents.map((content) => (
          <div key={content.id} className="border-b border-codezone-border p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                {(() => {
                  const Icon = contentTypeIcons[content.type as keyof typeof contentTypeIcons];
                  return <Icon className="w-4 h-4 text-primary" />;
                })()}
                <span className="text-sm font-medium text-foreground">
                  {contentTypeLabels[content.type as keyof typeof contentTypeLabels]}
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeContent(content.id)}
                className="h-6 w-6 p-0 hover:bg-codezone-hover"
              >
                <X className="w-3 h-3" />
              </Button>
            </div>

            {/* Content-specific inputs */}
            {content.type === 'note' && (
              <div className="space-y-3">
                <Input
                  placeholder="Note title (optional)"
                  value={content.metadata?.title || ""}
                  onChange={(e) => updateContent(content.id, {
                    metadata: { ...content.metadata, title: e.target.value }
                  })}
                  className="bg-codezone-bg border-codezone-border"
                />
                <Textarea
                  placeholder="Write your note..."
                  value={content.content}
                  onChange={(e) => updateContent(content.id, { content: e.target.value })}
                  className="min-h-[80px] bg-codezone-bg border-codezone-border"
                />
                <Input
                  placeholder="Tags (comma-separated)"
                  value={content.metadata?.tags?.join(", ") || ""}
                  onChange={(e) => updateContent(content.id, {
                    metadata: { 
                      ...content.metadata, 
                      tags: e.target.value.split(",").map(tag => tag.trim()).filter(Boolean)
                    }
                  })}
                  className="bg-codezone-bg border-codezone-border"
                />
              </div>
            )}

            {content.type === 'link' && (
              <div className="space-y-3">
                <Input
                  placeholder="Link title"
                  value={content.content}
                  onChange={(e) => updateContent(content.id, { content: e.target.value })}
                  className="bg-codezone-bg border-codezone-border"
                />
                <Input
                  placeholder="URL"
                  value={content.metadata?.url || ""}
                  onChange={(e) => updateContent(content.id, {
                    metadata: { ...content.metadata, url: e.target.value }
                  })}
                  className="bg-codezone-bg border-codezone-border"
                />
                <Textarea
                  placeholder="Description (optional)"
                  value={content.metadata?.description || ""}
                  onChange={(e) => updateContent(content.id, {
                    metadata: { ...content.metadata, description: e.target.value }
                  })}
                  className="min-h-[60px] bg-codezone-bg border-codezone-border"
                />
              </div>
            )}

            {content.type === 'reference' && (
              <div className="space-y-3">
                <Textarea
                  placeholder="Quote or reference text..."
                  value={content.content}
                  onChange={(e) => updateContent(content.id, { content: e.target.value })}
                  className="min-h-[80px] bg-codezone-bg border-codezone-border"
                />
                <Input
                  placeholder="Source"
                  value={content.metadata?.source || ""}
                  onChange={(e) => updateContent(content.id, {
                    metadata: { ...content.metadata, source: e.target.value }
                  })}
                  className="bg-codezone-bg border-codezone-border"
                />
                <Input
                  placeholder="Title (optional)"
                  value={content.metadata?.title || ""}
                  onChange={(e) => updateContent(content.id, {
                    metadata: { ...content.metadata, title: e.target.value }
                  })}
                  className="bg-codezone-bg border-codezone-border"
                />
              </div>
            )}

            {content.type === 'code' && (
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Select 
                    value={content.metadata?.language || 'javascript'} 
                    onValueChange={(value) => updateContent(content.id, {
                      metadata: { ...content.metadata, language: value }
                    })}
                  >
                    <SelectTrigger className="w-40 bg-codezone-bg border-codezone-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="javascript">JavaScript</SelectItem>
                      <SelectItem value="typescript">TypeScript</SelectItem>
                      <SelectItem value="python">Python</SelectItem>
                      <SelectItem value="java">Java</SelectItem>
                      <SelectItem value="css">CSS</SelectItem>
                      <SelectItem value="html">HTML</SelectItem>
                      <SelectItem value="sql">SQL</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    placeholder="Title (optional)"
                    value={content.metadata?.title || ""}
                    onChange={(e) => updateContent(content.id, {
                      metadata: { ...content.metadata, title: e.target.value }
                    })}
                    className="bg-codezone-bg border-codezone-border"
                  />
                </div>
                <Textarea
                  placeholder={`// Write your ${content.metadata?.language || 'code'} here...`}
                  value={content.content}
                  onChange={(e) => updateContent(content.id, { content: e.target.value })}
                  className="min-h-[120px] font-mono bg-codezone-bg border-codezone-border"
                />
              </div>
            )}

            {content.type === 'image' && (
              <div className="space-y-3">
                <Input
                  placeholder="Image URL"
                  value={content.content}
                  onChange={(e) => updateContent(content.id, { content: e.target.value })}
                  className="bg-codezone-bg border-codezone-border"
                />
                <Input
                  placeholder="Image title/caption (optional)"
                  value={content.metadata?.title || ""}
                  onChange={(e) => updateContent(content.id, {
                    metadata: { ...content.metadata, title: e.target.value }
                  })}
                  className="bg-codezone-bg border-codezone-border"
                />
              </div>
            )}
          </div>
        ))}

        {/* Main Text Input */}
        <div className="p-4">
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything..."
            className="min-h-[44px] max-h-32 resize-none border-0 bg-transparent focus-visible:ring-0 text-foreground placeholder:text-codezone-muted"
            rows={1}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between px-4 pb-4">
          <div className="flex items-center space-x-1">
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAddMenu(!showAddMenu)}
                className="h-8 w-8 p-0 hover:bg-codezone-hover"
              >
                <Plus className="w-4 h-4 codezone-nav-item" />
              </Button>

              {showAddMenu && (
                <div className="absolute bottom-full left-0 mb-2 bg-codezone-card border border-codezone-border rounded-lg shadow-lg p-2 min-w-[160px]">
                  {(Object.keys(contentTypeIcons) as ContentType[]).map((type) => {
                    const Icon = contentTypeIcons[type];
                    const label = contentTypeLabels[type];
                    return (
                      <Button
                        key={type}
                        variant="ghost"
                        size="sm"
                        onClick={() => addContent(type)}
                        className="w-full justify-start h-8 hover:bg-codezone-hover"
                      >
                        <Icon className="w-4 h-4 mr-2" />
                        {label}
                      </Button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <Button
            onClick={handleSend}
            disabled={!message.trim() && contents.every(c => !c.content.trim())}
            size="sm"
            className="h-8 bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};