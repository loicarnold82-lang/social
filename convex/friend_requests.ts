import { ConvexError } from 'convex/values';
import { query } from './_generated/server';
import { getAuthUserId } from '@convex-dev/auth/server';

export const get = query({
  args: {},
  handler: async (ctx, args) => {
        const currentUserId = await getAuthUserId(ctx);
        if (!currentUserId) {
      throw new ConvexError("Not signed in");
    }

    if (!currentUserId) throw new ConvexError('User not found');

    const friendRequests = await ctx.db
      .query('friend_requests')
      .withIndex('by_receiver', q => q.eq('receiver', currentUserId))
      .collect();

    const requestsWithSender = await Promise.all(
      friendRequests.map(async friendRequest => {
        const sender = await ctx.db.get(friendRequest.sender);
        if (!sender) throw new ConvexError('Sender not found');

        return { ...friendRequest, sender };
      })
    );

    return requestsWithSender;
  },
});
