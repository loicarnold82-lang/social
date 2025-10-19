"use client";

import { SettingsPanelTrigger } from "@/components/settings-panel";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  RiCodeSSlashLine,
  RiShareLine,
  RiShareCircleLine,
  RiShining2Line,
  RiAttachment2,
  RiMicLine,
  RiLeafLine,
} from "@remixicon/react";
import { useRef, useEffect, useState } from "react";
import { ChatMessage } from "./chat-messages-component";
import { SimpleEditor } from "../tiptap-templates/simple/simple-editor";
import { useMutationHandler } from "@/hooks/use-mutation-handler";
import { api } from "@/convex/_generated/api";
import { CURRENT_DIALOGE } from "@/constatnts";
import { Light as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  docco,
  solarizedDark,
  github,
  monokai,
  shadesOfPurple,
} from "react-syntax-highlighter/dist/esm/styles/hljs";
import { useQuery } from "convex/react";
import { Id } from "@/convex/_generated/dataModel";
import { useIsMobile } from "@/hooks/use-mobile";
import LatexDrawer from "../general-components/lexical-post-drawer";
import PostDialoges from "../floating-components/PostDialoges";

const CurrentMessage = ({
  type,
  content,
}: {
  type: keyof typeof CURRENT_DIALOGE;
  content: any;
}) => {
  switch (type) {
    case CURRENT_DIALOGE.TEXT:
      return <p>{content} </p>;

    case CURRENT_DIALOGE.LATEX:
      return <SimpleEditor editor_content={content} isPost={true} />;

    case CURRENT_DIALOGE.CODE:
      return (
        <SyntaxHighlighter
          language={"javascript"}
          style={monokai}
          customStyle={{
            padding: "1rem",
            background: "transparent",
            margin: 0,
          }}
          showLineNumbers
        >
          {content}
        </SyntaxHighlighter>
      );

    default:
      return null;
  }
};

export default function Chat({ params }: { params: string }) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView();
  }, []);

  const post = {
    content: [
      {
        attrs: { textAlign: null },
        content: [
          {
            text: "Solving a System of 3 Simultaneous Equations",
            type: "text",
          },
        ],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [{ text: "Solve the system:", type: "text" }],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [
          {
            text: "$ \\begin{cases} 2x + y - z = 8 \\\\ -3x - y + 2z = -11 \\\\-2x + y + 2z = -3 \\end{cases} $",
            type: "text",
          },
        ],
        type: "paragraph",
      },
      {
        attrs: { level: 2, textAlign: null },
        content: [
          {
            marks: [{ type: "bold" }],
            text: "Method 1: Elimination (Manual)",
            type: "text",
          },
        ],
        type: "heading",
      },
      {
        attrs: { textAlign: null },
        content: [
          {
            marks: [{ type: "bold" }],
            text: "Step 1: Choose a variable to eliminate.",
            type: "text",
          },
        ],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [{ text: "Let’s eliminate $y$.", type: "text" }],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [
          {
            text: "We use equation (1) and (2):",
            type: "text",
          },
        ],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [
          {
            text: "From equations (1) and (2):",
            type: "text",
          },
        ],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [
          {
            text: "$\\begin{aligned}&2x + y - z = 8 \\quad \\text{(1)}\\\\&-3x - y + 2z = -11 \\quad \\text{(2)}\\end{aligned}$",
            type: "text",
          },
        ],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [{ text: "Add (1) and (2):", type: "text" }],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [
          {
            text: "$(2x - 3x) + (y - y) + (-z + 2z) = 8 + (-11) \\\\ \\begin{aligned}-x + z = -3 \\quad \\text{(4)}\\end{aligned} $",
            type: "text",
          },
        ],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [
          {
            text: "Now eliminate $y$ again using equation (1) and (3):",
            type: "text",
          },
        ],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [
          {
            text: "$\\begin{aligned}&2x + y - z = 8 \\quad \\text{(1)}\\\\&-2x + y + 2z = -3 \\quad\\text{(3)}\\end{aligned}$",
            type: "text",
          },
        ],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [{ text: "Subtract (1) from (3):", type: "text" }],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [
          {
            text: "$(-2x - 2x) + (y - y) + (2z + z) = -3 - 8 \\\\-4x + 3z = -11 \\quad \\text{(5)}$",
            type: "text",
          },
        ],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [
          {
            text: "Step 2: Solve the 2-variable system (4) and (5):",
            type: "text",
          },
        ],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [
          {
            text: "From (4): $-x + z = -3 \\Rightarrow z = x - 3$",
            type: "text",
          },
        ],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [{ text: "Substitute into (5):", type: "text" }],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [
          {
            text: "$-4x + 3(x - 3) = -11 \\\\-4x + 3x - 9 = -11 \\\\-x - 9 = -11 \\Rightarrow x = 2$",
            type: "text",
          },
        ],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [{ text: "Then,", type: "text" }],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [{ text: "$z = 2 - 3 = -1$", type: "text" }],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [
          {
            text: "Substitute into (1) to find $y$:",
            type: "text",
          },
        ],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [
          {
            text: "$2(2) + y - (-1) = 8 \\\\4 + y + 1 = 8 \\Rightarrow y = 3$",
            type: "text",
          },
        ],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [{ text: "Final Answer:", type: "text" }],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [
          {
            text: "$\\boxed{x = 2,\\quad y = 3,\\quad z = -1}$",
            type: "text",
          },
        ],
        type: "paragraph",
      },
      {
        attrs: { textAlign: null },
        content: [{ type: "hardBreak" }],
        type: "paragraph",
      },
    ],
    type: "doc",
  };

  const messagess = [
    {
      senderId: "jx7cdzfd8mb9gw41mpg8q5v2ns7jptg7",
      conversationId: "conv_1",
      type: "TEXT",
      content: "Hey, how are you doing today?",
    },
    {
      senderId: "jx7bqxexf0tz1dkv6jjc4eaf1x7hvq99",
      conversationId: "conv_1",
      type: "TEXT",
      content: "I'm good, thanks! Just working on some math homework.",
    },
    {
      senderId: "jx7cdzfd8mb9gw41mpg8q5v2ns7jptg7",
      conversationId: "conv_1",
      type: "LATEX",
      content: {
        content: [
          {
            attrs: { textAlign: null },
            content: [
              {
                text: "$\\int_0^1 x^2 dx = \\frac{1}{3}$",
                type: "text",
              },
            ],
            type: "paragraph",
          },
        ],

        type: "doc",
      },
    },
    {
      senderId: "jx7bqxexf0tz1dkv6jjc4eaf1x7hvq99",
      conversationId: "conv_1",
      type: "CODE",
      content: `function greet(name) {\n  return "Hello, " + name;\n}`,
    },
    {
      senderId: "jx7cdzfd8mb9gw41mpg8q5v2ns7jptg7",
      conversationId: "conv_2",
      type: "IMAGES",
      content: [
        { url: "https://example.com/image1.jpg", alt: "Graph screenshot" },
        { url: "https://example.com/image2.jpg", alt: "Equation diagram" },
      ],
    },
    {
      senderId: "user_3",
      conversationId: "conv_2",
      type: "TEXT",
      content: "Here are the charts from the report.",
    },
    {
      senderId: "jx7bqxexf0tz1dkv6jjc4eaf1x7hvq99",
      conversationId: "conv_3",
      type: "CODE",
      content: `const sum = (a, b) => a + b;`,
    },
    {
      senderId: "user_3",
      conversationId: "conv_3",
      type: "LATEX",
      content: {
        content: [
          {
            attrs: { textAlign: null },
            content: [
              {
                text: "$E = mc^2$",
                type: "text",
              },
            ],
            type: "paragraph",
          },
        ],

        type: "doc",
      },
    },
    {
      senderId: "jx7cdzfd8mb9gw41mpg8q5v2ns7jptg7",
      conversationId: "conv_3",
      type: "IMAGES",
      content: [
        { url: "https://example.com/image3.png", alt: "Physics Diagram" },
      ],
    },
    {
      senderId: "jx7bqxexf0tz1dkv6jjc4eaf1x7hvq99",
      conversationId: "conv_1",
      type: "TEXT",
      content: "Let’s review the code tomorrow.",
    },
  ];

  const [message, setMessage] = useState("");
  const { mutate: sendMessage } = useMutationHandler(api.message.create);
  const [open, setOpen] = useState(false);
  const [currentDialoge, setCurrentDialoge] = useState<
    keyof typeof CURRENT_DIALOGE
  >(CURRENT_DIALOGE.CODE);
  const openCode = () => {
    setCurrentDialoge(CURRENT_DIALOGE.CODE);
    setOpen(true);
  };

  const openPhotos = () => {
    // setCurrentDialoge(CURRENT_DIALOGE.PHOTOS);
    setOpen(true);
  };

  const openLatex = () => {
    setCurrentDialoge(CURRENT_DIALOGE.LATEX);
    setOpen(true);
  };

  const messages = useQuery(api.messages.get, {
    id: params as Id<"conversations">,
  });
  const sendingMessage = async () => {
    try {
      let send = await sendMessage({
        conversationId: params,
        type: "TEXT",
        content: message,
      });
    } catch (error) {
      console.log(error);
    } finally {
      setMessage("");
    }
  };

  const user = useQuery(api.user.currentUser);
  const currentUser = "jx7cdzfd8mb9gw41mpg8q5v2ns7jptg7";
  const sortedMessages = messages?.sort(
    (a, b) => a._creationTime - b._creationTime,
  );

  const isMobile = useIsMobile();
  return (
    <ScrollArea className="flex-1 [&>div>div]:h-full w-full shadow-md  bg-background">
      <div className="h-full flex flex-col px-4 md:px-6 lg:px-8">
        {/* Header */}

        <PostDialoges open={open} setOpen={setOpen} currentDialoge={currentDialoge} />

        <div className="py-5 bg-background sticky top-0 z-10 before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-gradient-to-r before:from-black/[0.06] before:via-black/10 before:to-black/[0.06]">
          <div className="flex items-center justify-between gap-2">
            <Breadcrumb>
              <BreadcrumbList className="sm:gap-1.5">
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Playground</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Chat</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="flex items-center gap-1 -my-2 -me-2">
              <Button variant="ghost" className="px-2">
                <RiCodeSSlashLine
                  className="text-muted-foreground sm:text-muted-foreground/70 size-5"
                  size={20}
                  aria-hidden="true"
                />
                <span className="max-sm:sr-only">Code</span>
              </Button>
              <Button variant="ghost" className="px-2">
                <RiShareLine
                  className="text-muted-foreground sm:text-muted-foreground/70 size-5"
                  size={20}
                  aria-hidden="true"
                />
                <span className="max-sm:sr-only">Share</span>
              </Button>
              <Button variant="ghost" className="px-2">
                <RiShareCircleLine
                  className="text-muted-foreground sm:text-muted-foreground/70 size-5"
                  size={20}
                  aria-hidden="true"
                />
                <span className="max-sm:sr-only">Export</span>
              </Button>
              <SettingsPanelTrigger />
            </div>
          </div>
        </div>
        {/* Chat */}
        <div className="relative grow">
          <div className="max-w-3xl mx-auto mt-6 space-y-6">
            <div className="text-center my-8">
              <div className="inline-flex items-center bg-white rounded-full border border-black/[0.08] shadow-xs text-xs font-medium py-1 px-3 text-foreground/80">
                <RiShining2Line
                  className="me-1.5 text-muted-foreground/90 -ms-1"
                  size={14}
                  aria-hidden="true"
                />
                Today
              </div>
            </div>

            {sortedMessages?.map((message, i) => (
              <ChatMessage
                key={i}
                isUser={message.senderId === currentUser ? true : false}
              >
                <CurrentMessage
                  type={message.type as keyof typeof CURRENT_DIALOGE}
                  content={message.content}
                />
              </ChatMessage>
            ))}

            <div ref={messagesEndRef} aria-hidden="true" />
          </div>
        </div>
        {/* Footer */}
        <div className="sticky bottom-0 pt-4 md:pt-8 z-50">
          <div className="max-w-3xl mx-auto bg-background rounded-[20px] pb-4 md:pb-8">
            <div className="relative rounded-[20px] border border-transparent bg-muted transition-colors focus-within:bg-muted/50 focus-within:border-input has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50 [&:has(input:is(:disabled))_*]:pointer-events-none">
              <textarea
                className="flex sm:min-h-[84px] w-full bg-transparent px-4 py-3 text-[15px] leading-relaxed text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-none [resize:none]"
                placeholder="Ask me anything..."
                aria-label="Enter your prompt"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              {/* Textarea buttons */}
              <div className="flex items-center justify-between gap-2 p-3">
                {/* Left buttons */}
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full size-8 border-none hover:bg-background hover:shadow-md transition-[box-shadow]"
                    onClick={() => openLatex()}
                  >
                    <RiAttachment2
                      className="text-muted-foreground/70 size-5"
                      size={20}
                      aria-hidden="true"
                    />
                    <span className="sr-only">Attach</span>
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => openCode()}
                    className="rounded-full size-8 border-none hover:bg-background hover:shadow-md transition-[box-shadow]"
                  >
                    <RiMicLine
                      className="text-muted-foreground/70 size-5"
                      size={20}
                      aria-hidden="true"
                    />
                    <span className="sr-only">Audio</span>
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full size-8 border-none hover:bg-background hover:shadow-md transition-[box-shadow]"
                  >
                    <RiLeafLine
                      className="text-muted-foreground/70 size-5"
                      size={20}
                      aria-hidden="true"
                    />
                    <span className="sr-only">Action</span>
                  </Button>
                </div>
                {/* Right buttons */}
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full size-8 border-none hover:bg-background hover:shadow-md transition-[box-shadow]"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="none"
                    >
                      <g clipPath="url(#icon-a)">
                        <path
                          fill="url(#icon-b)"
                          d="m8 .333 2.667 5 5 2.667-5 2.667-2.667 5-2.667-5L.333 8l5-2.667L8 .333Z"
                        />
                        <path
                          stroke="#451A03"
                          strokeOpacity=".04"
                          d="m8 1.396 2.225 4.173.072.134.134.071L14.604 8l-4.173 2.226-.134.071-.072.134L8 14.604l-2.226-4.173-.071-.134-.134-.072L1.396 8l4.173-2.226.134-.071.071-.134L8 1.396Z"
                        />
                      </g>
                      <defs>
                        <linearGradient
                          id="icon-b"
                          x1="8"
                          x2="8"
                          y1=".333"
                          y2="15.667"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="#FDE68A" />
                          <stop offset="1" stopColor="#F59E0B" />
                        </linearGradient>
                        <clipPath id="icon-a">
                          <path fill="#fff" d="M0 0h16v16H0z" />
                        </clipPath>
                      </defs>
                    </svg>
                    <span className="sr-only">Generate</span>
                  </Button>
                  <Button
                    onClick={() => sendingMessage()}
                    className="rounded-full h-8"
                  >
                    send
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ScrollArea>
  );
}
