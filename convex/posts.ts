import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { paginationOptsValidator } from "convex/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const list = query({
  args: { paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) => {
    const foo = await ctx.db
      .query("posts")
      .order("desc")
      .paginate(args.paginationOpts);
     console.log("THSES ARE ALL THE POSTS:", foo);
    return foo;
  },
});

export const singlePost = query({
  args: { id:v.id("posts")},
  handler: async (ctx, args) => {
   return await ctx.db.get(args.id)
     
  },
});

export const listWithExtraArg = query({
  args: { paginationOpts: paginationOptsValidator, author: v.optional(v.id("users")) },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not signed in");
    }

    return await ctx.db
      .query("posts")
      .filter((q) => q.eq(q.field("user_id"), args.author))
      .order("desc")
      .paginate(args.paginationOpts);
  },
});

export const listWithTransformation = query({
  args: { paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) => {
    const results = await ctx.db
      .query("posts")
      .order("desc")
      .paginate(args.paginationOpts);
    return {
      ...results,
      page: results.page.map((posts) => ({
        user_id: posts.user_id.slice(0, 1),
      })),
    };
  },
});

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
