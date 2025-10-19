import { ConvexError } from "convex/values";
import { MutationCtx, query, QueryCtx } from "./_generated/server";
import { Id } from "./_generated/dataModel";
import { getAuthUserId } from "@convex-dev/auth/server";

export const get = query({
  args: {},
  handler: async (ctx) => {
    const currentUserId = await getAuthUserId(ctx);
    if (!currentUserId) {
      throw new ConvexError("Not signed in");
    }

   

    const conversationMemberships = await ctx.db
      .query("conversation_members")
      .withIndex("by_memberId", (q) => q.eq("memberId", currentUserId))
      .collect();

    const conversations = await Promise.all(
      conversationMemberships?.map(async (conversationMembership) => {
        const conversation = await ctx.db.get(
          conversationMembership.conversationId
        );

        if (!conversation) {
          throw new ConvexError("Conversation not found");
        }

        return conversation;
      })
    );

    const conversationWithDetails = await Promise.all(
      conversations.map(async (conversation, index) => {
        const allConversationMemberships = await ctx.db
          .query("conversation_members")
          .withIndex("by_conversationId", (q) =>
            q.eq("conversationId", conversation?._id)
          )
          .collect();

        const lastMessage = await getLastMessageDetails({
          ctx,
          conversationId: conversation.lastMessage,
        });

        const lastSeenMessage = conversationMemberships[index].lastSeenMessage
          ? await ctx.db.get(conversationMemberships[index].lastSeenMessage)
          : null;

        const lastSeenMessageTime = lastSeenMessage
          ? lastSeenMessage._creationTime
          : -1;

        const unreadMessages = await ctx.db
          .query("messages")
          .withIndex("by_conversationId", (q) =>
            q.eq("conversationId", conversation._id)
          )
          .filter((q) => q.gt(q.field("_creationTime"), lastSeenMessageTime))
          .filter((q) => q.neq(q.field("senderId"), currentUserId))
          .collect();

        if (conversation.isGroup) {
          return {
            conversation,
            unseenCount: unreadMessages.length,
            ...lastMessage,
          };
        } else {
          const otherMember = allConversationMemberships.filter(
            (membership) => membership.memberId !== currentUserId
          )[0];

          const otherMemberData = await ctx.db.get(otherMember.memberId);

          return {
            conversation,
            otherMember: otherMemberData,
            unseenCount: unreadMessages.length,
            lastMessage,
          };
        }
      })
    );

    return conversationWithDetails;
  },
});

const getLastMessageDetails = async ({
  ctx,
  conversationId,
}: {
  ctx: QueryCtx | MutationCtx;
  conversationId: Id<"messages"> | undefined;
}) => {
  if (!conversationId) {
    return null;
  }

  const message = await ctx.db.get(conversationId);

  if (!message) {
    return null;
  }

  const sender = await ctx.db.get(message.senderId);

  if (!sender) {
    return null;
  }

  const content = getMessageContent(message.type, message.content);

  return {
    lastMessageSender: sender.name,
    lastMessageContent: content,
    lastMessageTimestamp: message._creationTime,
  };
};

const getMessageContent = (type: string, content: any) => {
  switch (type) {
    case "text":
      return content;
    case "image":
      return "📷 Image";
    case "audio":
      return "🔊 Audio";
    case "pdf":
      return "📎 Attachment";
    default:
      return "Unsupported message type";
  }
};
