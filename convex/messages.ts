import { ConvexError, v } from 'convex/values';
import { query } from './_generated/server';
import { getAuthUserId } from '@convex-dev/auth/server';


export const get = query({
  args: {
    id: v.id('conversations'),
  },
  handler: async (ctx, args) => {
      const currentUserId = await getAuthUserId(ctx);
      if (!currentUserId) {
        throw new ConvexError("Not signed in");
      }
    const membership = await ctx.db
      .query('conversation_members')
      .withIndex('by_memberId_conversationId', q =>
        q.eq('memberId', currentUserId).eq('conversationId', args.id)
      )
      .unique();

    if (!membership) throw new ConvexError('Not a member of this conversation');

    const messages = await ctx.db
      .query('messages')
      .withIndex('by_conversationId', q => q.eq('conversationId', args.id))
      .order('asc')
      .collect();

    const messageWithUsers = await Promise.all(
      messages.map(async message => {
        const sender = await ctx.db.get(message.senderId);

        if (!sender) throw new ConvexError('Sender not found');

        return {
          ...message,
          senderImage: sender.image,
          senderName: sender.name,
          isCurrentUser: sender._id === currentUserId,
        };
      })
    );

    return messageWithUsers;
  },
});
