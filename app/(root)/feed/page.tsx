import { CodeZoneHeader } from "@/components/code-zone/CodeZoneHeader";
import { CodeZoneLayout } from "@/components/code-zone/CodeZoneLayout";
import { CodeZonePost } from "@/components/code-zone/CodeZonePost";
import { FeedPost } from "@/components/general-components/FeedPost";

const Index = () => {
  const samplePosts = [
    {
      author: {
        name: "tanhac2005",
        title: "TypeScript Developer",
        verified: true
      },
      content: "TypeScript useful advanced types",
      code: `type ReduceItemsArr extends ReadonlyArray<any>, Result extends readonly any[] = []
> : Arr extends ReadonlyArrayMenuItems>
  ? ReduceItems<Rest, [...Result, ...MenuItems]>
  : never
? Arr extends readonly [infer H, ...infer Tail]
  ? H extends {items: ReadonlyArrayMenuItems>}
    ? ReduceItems<Tail, [...Result, ...MenuItems]>
  : never
? never`,
      timestamp: "2 hours ago", 
      votes: 204,
      comments: 49,
      views: "12k",
      tags: ["typescript", "advanced", "types"],
      language: "typescript"
    }
  ];

  return (
 
      <div className="max-w-2xl mx-auto">
        <FeedPost />
        <div className="p-4 space-y-4">
          {samplePosts.map((post, index) => (
            <CodeZonePost key={index} {...post} />
          ))}
        </div>
      </div>

  );
};

export default Index;


