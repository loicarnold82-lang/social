import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const get = query({
  args: {
    id: v.id("conversations"),
  },
  handler: async (ctx, args) => {
    const currentUserId = await getAuthUserId(ctx);
    if (!currentUserId) {
      throw new ConvexError("Not signed in");
    }
    const conversation = await ctx.db.get(args.id);

    if (!conversation) throw new ConvexError("Conversation not found");

    const membership = await ctx.db
      .query("conversation_members")
      .withIndex("by_memberId_conversationId", (q) =>
        q.eq("memberId", currentUserId).eq("conversationId", conversation._id)
      )
      .unique();

    if (!membership) throw new ConvexError("Not a member of this conversation");

    const allConversationMemberships = await ctx.db
      .query("conversation_members")
      .withIndex("by_conversationId", (q) => q.eq("conversationId", args.id))
      .collect();

    if (!conversation.isGroup) {
      const otherMembership = allConversationMemberships.filter(
        (membership) => membership.memberId !== currentUserId
      )[0];

      const otherMember = await ctx.db.get(otherMembership?.memberId);

      return {
        ...conversation,
        otherMember: {
          ...otherMember,
          lastSeenMessageId: otherMembership?.lastSeenMessage,
        },
        otherMembers: null,
      };
    } else {
      const otherMembers = await Promise.all(
        allConversationMemberships
          .filter((membership) => membership.memberId !== currentUserId)
          .map(async (membership) => {
            const member = await ctx.db.get(membership.memberId);

            if (!member) throw new ConvexError("Member not found");

            return {
              username: member.name,
              lastSeenMessageId: membership.lastSeenMessage,
              _id: member._id,
            };
          })
      );

      return {
        ...conversation,
        otherMember: null,
        otherMembers,
      };
    }
  },
});

export const deleteGroup = mutation({
  args: {
    conversationId: v.id("conversations"),
  },
  handler: async (ctx, args) => {
    const currentUserId = await getAuthUserId(ctx);
    if (!currentUserId) {
      throw new ConvexError("Not signed in");
    }

    const conversation = await ctx.db.get(args.conversationId);

    if (!conversation) throw new ConvexError("Conversation not found");

    const memberships = await ctx.db
      .query("conversation_members")
      .withIndex("by_conversationId", (q) =>
        q.eq("conversationId", args.conversationId)
      )
      .collect();

    if (!memberships)
      throw new ConvexError(
        "Cannot delete a conversation with only one member"
      );

    const messages = await ctx.db
      .query("messages")
      .withIndex("by_conversationId", (q) =>
        q.eq("conversationId", args.conversationId)
      )
      .collect();

    await ctx.db.delete(args.conversationId);
    await Promise.all(
      memberships.map((membership) => ctx.db.delete(membership._id))
    );
    await Promise.all(messages.map((message) => ctx.db.delete(message._id)));
  },
});

export const leaveGroup = mutation({
  args: {
    conversationId: v.id("conversations"),
  },
  handler: async (ctx, args) => {
    const currentUserId = await getAuthUserId(ctx);
    if (!currentUserId) {
      throw new ConvexError("Not signed in");
    }

    const conversation = await ctx.db.get(args.conversationId);

    if (!conversation) throw new ConvexError("Conversation not found");

    const membership = await ctx.db
      .query("conversation_members")
      .withIndex("by_memberId_conversationId", (q) =>
        q
          .eq("memberId", currentUserId)
          .eq("conversationId", args.conversationId)
      )
      .unique();

    if (!membership) throw new ConvexError("Not a member of this conversation");

    await ctx.db.delete(membership._id);
  },
});

export const markAsRead = mutation({
  args: {
    conversationId: v.id("conversations"),
    messageId: v.id("messages"),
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
          .eq("conversationId", args.conversationId)
      )
      .unique();

    if (!membership) throw new ConvexError("Not a member of this conversation");

    const lastMessage = await ctx.db.get(args.messageId);

    await ctx.db.patch(membership._id, {
      lastSeenMessage: lastMessage ? lastMessage._id : undefined,
    });
  },
});

export const getConversationMembers = query({
  args: {
    conversationId: v.id("conversations"),
  },
  handler: async (ctx, args) => {
    const currentUserId = await getAuthUserId(ctx);
    if (!currentUserId) {
      throw new ConvexError("Not signed in");
    }
    const conversation = await ctx.db.get(args.conversationId);

    if (!conversation) throw new ConvexError("Conversation not found");

    const membership = await ctx.db
      .query("conversation_members")
      .withIndex("by_memberId_conversationId", (q) =>
        q.eq("memberId", currentUserId).eq("conversationId", conversation._id)
      )
      .unique();

    if (!membership) throw new ConvexError("Not a member of this conversation");

    const allConversationMemberships = await ctx.db
      .query("conversation_members")
      .withIndex("by_conversationId", (q) =>
        q.eq("conversationId", args.conversationId)
      )
      .collect();

    const members = await Promise.all(
      allConversationMemberships.map(async (membership) => {
        const member = await ctx.db.get(membership.memberId);

        if (!member) throw new ConvexError("Member not found");

        return {
          username: member.name,
          imageUrl: member.image,
          email: member.email,
          _id: member._id,
        };
      })
    );

    return {
      members,
      conversation,
    };
  },
});
