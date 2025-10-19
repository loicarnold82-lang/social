import { v } from "convex/values";
import { mutation } from "./_generated/server";

export const send = mutation({
  args: {
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    main_content: v.union(v.string(),  v.any()),
    user_id: v.id("users"),
    content_type: v.union(
      v.literal("CODE"),
      v.literal("LATEX"),
      v.literal("TEXT"),
      v.literal("IMAGES")
    ),
  },
  handler: async (ctx, args) => {
    const { title, description, main_content, user_id, content_type } = args;
    await ctx.db.insert("posts", {
      title,
      content_type,
      description,
      main_content,
      user_id,
    });
  },
});