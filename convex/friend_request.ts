import { mutation } from "./_generated/server";
import { v, ConvexError } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const create = mutation({
  args: {
    id: v.id("users"),
  },
  handler: async (ctx, args) => {
    const currentUserId = await getAuthUserId(ctx);
    if (!currentUserId) {
      throw new ConvexError("Not signed in");
    }
    const receiver = await ctx.db.get(args.id);

    if (!receiver) throw new ConvexError("Receiver not found");

    const requestAlreadyExists = await ctx.db
      .query("friend_requests")
      .withIndex("by_receiver_sender", (q) =>
        q.eq("receiver", receiver._id).eq("sender", currentUserId)
      )
      .unique();

    if (requestAlreadyExists) throw new ConvexError("Request already exists");

    const requestAlreadyReceived = await ctx.db
      .query("friend_requests")
      .withIndex("by_receiver_sender", (q) =>
        q.eq("receiver", currentUserId).eq("sender", receiver._id)
      )
      .unique();

    if (requestAlreadyReceived)
      throw new ConvexError("Request already received");

    const contacts1 = await ctx.db
      .query("contacts")
      .withIndex("by_user1", (q) => q.eq("user1", currentUserId))
      .collect();

    const contacts2 = await ctx.db
      .query("contacts")
      .withIndex("by_user2", (q) => q.eq("user2", currentUserId))
      .collect();

    if (
      contacts1.some((contact) => contact.user2 === receiver._id) ||
      contacts2.some((contact) => contact.user1 === receiver._id)
    ) {
      throw new ConvexError(`Already friends ${receiver.email}`);
    }

    const request = ctx.db.insert("friend_requests", {
      sender: currentUserId,
      receiver: receiver._id,
    });

    return request;
  },
});

export const decline = mutation({
  args: {
    id: v.id("friend_requests"),
  },
  handler: async (ctx, args) => {
    const currentUserId = await getAuthUserId(ctx);
    if (!currentUserId) {
      throw new ConvexError("Not signed in");
    }

    if (!currentUserId) throw new ConvexError("User not found");

    const currentFriendRequest = await ctx.db.get(args.id);

    if (
      !currentFriendRequest ||
      currentFriendRequest.receiver !== currentUserId
    )
      throw new ConvexError("Invalid friend request");

    await ctx.db.delete(args.id);
  },
});

export const accept = mutation({
  args: {
    id: v.id("friend_requests"),
  },
  handler: async (ctx, args) => {
    const currentUserId = await getAuthUserId(ctx);
    if (!currentUserId) {
      throw new ConvexError("Not signed in");
    }
    if (!currentUserId) throw new ConvexError("User not found");

    const currentFriendRequest = await ctx.db.get(args.id);

    if (
      !currentFriendRequest ||
      currentFriendRequest.receiver !== currentUserId
    )
      throw new ConvexError("Invalid friend request");

    const conversationId = await ctx.db.insert("conversations", {
      isGroup: false,
    });

    await ctx.db.insert("contacts", {
      user1: currentUserId,
      user2: currentFriendRequest.sender,
      conversationId,
    });

    await ctx.db.insert("conversation_members", {
      memberId: currentUserId,
      conversationId,
    });

    await ctx.db.insert("conversation_members", {
      memberId: currentFriendRequest.sender,
      conversationId,
    });

    await ctx.db.delete(currentFriendRequest._id);
  },
});
