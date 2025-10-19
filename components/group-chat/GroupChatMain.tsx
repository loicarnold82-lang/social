"use client";

import { useState } from "react";
import {
  Hash,
  Bell,
  Pin,
  Users,
  Search,
  Paperclip,
  Smile,
  Send,
  Copy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { MessageInput } from "./MessageInput";
import CodePalleteCard from "../cards/codepallet-card";

interface Message {
  id: string;
  user: string;
  avatar: string;
  timestamp: string;
  content: string;
  hasCode?: boolean;
  codeContent?: string;
  codeLanguage?: string;
}

const initialMessages: Message[] = [
  {
    id: "1",
    user: "Thenlie",
    avatar: "T",
    timestamp: "8/18/25, 2:15 AM",
    content:
      "Record is super useful when defining key/value objects that all have the same type of key and same type of value. IME, the majority...",
  },
  {
    id: "2",
    user: "Psi",
    avatar: "P",
    timestamp: "8/18/25, 2:15 AM",
    content:
      "Another handy one is ReturnType<typeof someFunction>\nThis way your type stays up to date if the function ever changes, albeit that shouldn't be happening very often.",
  },
  {
    id: "3",
    user: "seraph",
    avatar: "S",
    timestamp: "8/21/25, 11:33 AM",
    content:
      "Hey just wondering if there's a better/correct way to write this?",
    hasCode: true,
    codeLanguage: "typescript",
    codeContent: `import { useState } from "react";
import { GlassBox, GlassContainer } from "./components/GlassBox";

function Columns() {
  const [columnRatio, setColumnRatio] = useState("0fr 1fr");
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: columnRatio
      }}
    >
      <GlassBox />
      <GlassContainer />
    </div>
  );
}

export default Columns;`,
  },
];

export const GroupChatMain = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);

  const handleSendMessage = (
    content: string,
    isCode?: boolean,
    language?: string,
  ) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      user: "You",
      avatar: "Y",
      timestamp: new Date().toLocaleString(),
      content: isCode ? "" : content,
      hasCode: isCode,
      codeContent: isCode ? content : undefined,
      codeLanguage: language,
    };

    setMessages((prev) => [...prev, newMessage]);
  };
  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Chat Header */}
      <div className="h-12 border-b border-border px-4 flex items-center justify-between codezone-bg">
        <div className="flex items-center space-x-2">
          <Hash className="w-5 h-5 codezone-nav-item" />
          <span className="font-medium text-foreground">typescript</span>
          <Separator orientation="vertical" className="h-4" />
          <span className="text-sm codezone-muted">
            Questions and discussion about TypeScript. Please be civil, and
            use...
          </span>
        </div>

        <div className="flex items-center space-x-1">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Bell className="w-4 h-4 codezone-nav-item" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Pin className="w-4 h-4 codezone-nav-item" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Users className="w-4 h-4 codezone-nav-item" />
          </Button>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-2 top-1/2 transform -translate-y-1/2 codezone-muted" />
            <Input
              placeholder="Search"
              className="w-36 h-8 pl-8 bg-codezone-card border-codezone-border"
            />
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="flex space-x-3 group">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-primary-foreground font-medium">
                  {message.avatar}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-baseline space-x-2 mb-1">
                  <span className="font-medium text-foreground">
                    {message.user}
                  </span>
                  <span className="text-xs codezone-muted">
                    {message.timestamp}
                  </span>
                </div>

                <div className="text-sm text-foreground">{message.content}</div>

                {message.hasCode && message.codeContent && (
                  <div className="mt-2 bg-codezone-bg rounded border border-codezone-border">
                    <div className="flex items-center justify-between px-3 py-2 border-b border-codezone-border">
                      <span className="text-xs font-medium text-codezone-muted uppercase">
                        {message.codeLanguage || "code"}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0 hover:bg-codezone-hover"
                        onClick={() =>
                          navigator.clipboard.writeText(
                            message.codeContent || "",
                          )
                        }
                      >
                        <Copy className="w-3 h-3 codezone-nav-item" />
                      </Button>
                    </div>
                    <div className="p-3 overflow-x-auto">
                      <pre className="text-sm font-mono text-foreground whitespace-pre-wrap">
                        <CodePalleteCard content={message.codeContent} />
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Message Input */}
      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  );
};
