import { useState } from "react";
import { Bot, User, Sparkles } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AiMessage } from "./AiMessage";
import { AiMessageInput } from "./AiMessageInput";

export interface MessageContent {
  type: 'text' | 'note' | 'image' | 'link' | 'reference' | 'code';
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

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  contents: MessageContent[];
  timestamp: string;
}

const initialMessages: AiChatMessage[] = [
  {
    id: "1",
    role: "assistant",
    timestamp: new Date().toLocaleString(),
    contents: [
      {
        type: "text",
        content: "Hello! I'm your AI assistant. I can help you with various tasks and display rich content including notes, images, links, and references. How can I assist you today?"
      }
    ]
  },
  {
    id: "2", 
    role: "user",
    timestamp: new Date().toLocaleString(),
    contents: [
      {
        type: "text",
        content: "Can you show me an example of how you can display different types of content?"
      }
    ]
  },
  {
    id: "3",
    role: "assistant", 
    timestamp: new Date().toLocaleString(),
    contents: [
      {
        type: "text",
        content: "Absolutely! Here are examples of different content types I can display:"
      },
      {
        type: "note",
        content: "This is a note block that can contain important information, reminders, or structured thoughts.",
        metadata: {
          title: "Example Note",
          tags: ["example", "demo"]
        }
      },
      {
        type: "link",
        content: "React Documentation",
        metadata: {
          url: "https://react.dev",
          description: "The official React documentation with guides and API reference"
        }
      },
      {
        type: "reference",
        content: "\"The best way to learn React is by building projects and understanding the core concepts.\"",
        metadata: {
          source: "React Team",
          title: "Learning React Best Practices"
        }
      },
      {
        type: "code",
        content: `function useAiChat() {
  const [messages, setMessages] = useState([]);
  
  const sendMessage = (content) => {
    // AI chat logic here
    console.log('Sending:', content);
  };
  
  return { messages, sendMessage };
}`,
        metadata: {
          language: "typescript",
          title: "AI Chat Hook Example"
        }
      }
    ]
  }
];

export const AiChatInterface = () => {
  const [messages, setMessages] = useState<AiChatMessage[]>(initialMessages);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = (contents: MessageContent[]) => {
    const userMessage: AiChatMessage = {
      id: Date.now().toString(),
      role: "user",
      contents,
      timestamp: new Date().toLocaleString(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    
    // Simulate AI typing
    setIsTyping(true);
    setTimeout(() => {
      const aiResponse: AiChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        contents: [
          {
            type: "text",
            content: "I received your message! This is a simulated AI response. In a real implementation, this would connect to an AI service."
          }
        ],
        timestamp: new Date().toLocaleString(),
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-screen codezone-bg">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-codezone-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-codezone-accent flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">AI Assistant</h1>
            <p className="text-xs text-codezone-muted">Intelligent chat with rich content support</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-6 max-w-4xl mx-auto">
          {messages.map((message) => (
            <AiMessage key={message.id} message={message} />
          ))}
          
          {isTyping && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-codezone-accent flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="bg-codezone-card rounded-2xl px-4 py-3 border border-codezone-border">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-codezone-accent rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-codezone-accent rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-codezone-accent rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="border-t border-codezone-border">
        <AiMessageInput onSendMessage={handleSendMessage} />
      </div>
    </div>
  );
};