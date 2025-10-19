import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Paperclip, Smile, Send, Code2, X } from "lucide-react";

interface MessageInputProps {
  onSendMessage?: (content: string, isCode?: boolean, language?: string) => void;
}

export const MessageInput = ({ onSendMessage }: MessageInputProps) => {
  const [message, setMessage] = useState("");
  const [codeContent, setCodeContent] = useState("");
  const [isCodeMode, setIsCodeMode] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("javascript");

  const handleSend = () => {
    const content = isCodeMode ? codeContent : message;
    if (content.trim()) {
      if (onSendMessage) {
        onSendMessage(content, isCodeMode, isCodeMode ? selectedLanguage : undefined);
      }
      // Clear the input after sending
      if (isCodeMode) {
        setCodeContent("");
      } else {
        setMessage("");
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && !isCodeMode) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleCodeMode = () => {
    setIsCodeMode(!isCodeMode);
  };

  return (
    <div className="p-4 border-t border-border">
      <div className="bg-codezone-card rounded-lg border border-codezone-border">
        {isCodeMode ? (
          <div className="p-3">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-codezone-accent">Code Editor</span>
                <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                  <SelectTrigger className="w-32 h-7 text-xs bg-codezone-bg border-codezone-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="javascript">JavaScript</SelectItem>
                    <SelectItem value="typescript">TypeScript</SelectItem>
                    <SelectItem value="python">Python</SelectItem>
                    <SelectItem value="java">Java</SelectItem>
                    <SelectItem value="c">C</SelectItem>
                    <SelectItem value="cpp">C++</SelectItem>
                    <SelectItem value="css">CSS</SelectItem>
                    <SelectItem value="sql">SQL</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={toggleCodeMode}
                className="h-7 w-7 p-0 hover:bg-codezone-hover"
              >
                <X className="w-4 h-4 codezone-nav-item" />
              </Button>
            </div>
            
            <div className="bg-card rounded border border-border min-h-[120px]">
              <Textarea
                value={codeContent}
                onChange={(e) => setCodeContent(e.target.value)}
                placeholder={`// Write your ${selectedLanguage} code here...`}
                className="min-h-[120px] resize-none border-0 bg-transparent focus-visible:ring-0 font-mono text-sm text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>
        ) : (
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Message # typescript"
            className="min-h-[44px] max-h-32 resize-none border-0 bg-transparent focus-visible:ring-0 text-foreground placeholder:text-codezone-muted"
            rows={1}
          />
        )}
        
        <div className="flex items-center justify-between px-3 pb-3">
          <div className="flex items-center space-x-1">
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-codezone-hover">
              <Paperclip className="w-4 h-4 codezone-nav-item" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={toggleCodeMode}
              className={`h-8 w-8 p-0 hover:bg-codezone-hover ${isCodeMode ? 'bg-codezone-hover' : ''}`}
            >
              <Code2 className="w-4 h-4 codezone-nav-item" />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-codezone-hover">
              <Smile className="w-4 h-4 codezone-nav-item" />
            </Button>
          </div>
          
          <Button 
            onClick={handleSend}
            disabled={isCodeMode ? !codeContent.trim() : !message.trim()}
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