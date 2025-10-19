import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { paginationOptsValidator } from "convex/server";
import { getAuthUserId } from "@convex-dev/auth/server";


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