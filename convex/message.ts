import { ConvexError, v } from "convex/values";
import { mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const create = mutation({
  args: {
    conversationId: v.id("conversations"),
    type:v.union(
      v.literal("CODE"),
      v.literal("LATEX"),
      v.literal("TEXT"),
      v.literal("IMAGES"),
    ), 
    content: v.union(v.string(), v.any()), 
  },
  handler: async (ctx, args) => {
    const currentUserId = await getAuthUserId(ctx);
    if (!currentUserId) {
      throw new ConvexError("Not signed in");
    }
    const membership = await ctx.db
      .query("conversation_members")
      .withIndex("by_memberId_conversationId", (q) =>
        q
          .eq("memberId", currentUserId)
          .eq("conversationId", args.conversationId),
      )
      .unique();

    if (!membership) throw new ConvexError("Not a member of this conversation");

    const message = await ctx.db.insert("messages", {
      senderId: currentUserId,
      ...args,
    });

    await ctx.db.patch(args.conversationId, {
      lastMessage: message,
    });

    return message;
  },
});
